import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { google } from 'googleapis';
import { getCanonicalIndexableUrls, CANONICAL_SITE_URL } from '../src/utils/canonical-urls';

const SITE_URL = CANONICAL_SITE_URL;
const CACHE_FILE = path.join(process.cwd(), '.google-index-cache.json');
const MAX_URLS_PER_RUN = 190;
const REFRESH_DAYS = 14;
// Treat timestamps predating the canonical/edge hardening release as needing fresh submission
const MIN_VALID_CACHE_ISO = '2026-11-29T07:00:00.000Z';

// Known legacy www URLs that need Googlebot re-crawl to register 301 -> apex & drop www canonicals
const KNOWN_STALE_WWW_URLS = [
  'https://www.paranjapeblueridge.com/',
  'https://www.paranjapeblueridge.com/paranjape-blue-ridge-promenade-hinjewadi-pune',
  'https://www.paranjapeblueridge.com/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  'https://www.paranjapeblueridge.com/paranjape-blue-ridge-41-hinjewadi-pune',
];

function getCredentials() {
  const localPath = path.join(process.cwd(), 'scripts/google-service-account.json');
  if (fs.existsSync(localPath)) {
    try {
      return JSON.parse(fs.readFileSync(localPath, 'utf-8'));
    } catch (e) {
      console.error('❌ Failed to read scripts/google-service-account.json:', e);
    }
  }

  const rawEnv = process.env.GCP_SERVICE_ACCOUNT || process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (rawEnv) {
    try {
      return typeof rawEnv === 'string' ? JSON.parse(rawEnv) : rawEnv;
    } catch (e) {
      console.error('❌ Failed to parse GCP/Google service account env var:', e);
    }
  }

  const altPath = path.join(process.cwd(), 'credentials/service_account.json');
  if (fs.existsSync(altPath)) {
    try {
      return JSON.parse(fs.readFileSync(altPath, 'utf-8'));
    } catch (e) {
      console.error('❌ Failed to read credentials/service_account.json:', e);
    }
  }

  return null;
}

function pruneCache(
  rawCache: Record<string, string>,
  validUrlSet: Set<string>,
  forceReindex: boolean
): Record<string, string> {
  if (forceReindex) {
    return {};
  }
  const minCutoffMs = new Date(MIN_VALID_CACHE_ISO).getTime();
  const cleaned: Record<string, string> = {};
  for (const [url, isoDate] of Object.entries(rawCache)) {
    if (!validUrlSet.has(url)) continue;
    const ts = new Date(isoDate).getTime();
    if (!Number.isNaN(ts) && ts >= minCutoffMs) {
      cleaned[url] = isoDate;
    }
  }
  return cleaned;
}

async function pingWebSubFeed(feedUrl: string) {
  try {
    const body = new URLSearchParams({
      'hub.mode': 'publish',
      'hub.url': feedUrl,
    });
    const res = await fetch('https://pubsubhubbub.appspot.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    console.log(`📡 Google WebSub Hub ping (${feedUrl}): HTTP ${res.status}`);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`⚠️ Google WebSub Hub ping skipped: ${msg}`);
  }
}

async function discoverStaleWwwUrls(
  webmasters: ReturnType<typeof google.webmasters>,
  siteUrl: string | undefined
): Promise<string[]> {
  const wwwSet = new Set<string>(KNOWN_STALE_WWW_URLS);
  if (!siteUrl) return Array.from(wwwSet);

  try {
    const endDate = new Date().toISOString().slice(0, 10);
    const startDate = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
    const res = await webmasters.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate,
        endDate,
        dimensions: ['page'],
        rowLimit: 250,
      },
    });
    for (const row of res.data.rows || []) {
      const pageUrl = row.keys?.[0];
      if (pageUrl && pageUrl.includes('://www.paranjapeblueridge.com')) {
        wwwSet.add(pageUrl);
      }
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`⚠️ Could not query GSC Search Analytics for www URLs: ${msg}`);
  }
  return Array.from(wwwSet);
}

async function findUnindexedCanonicalUrls(
  searchconsole: ReturnType<typeof google.searchconsole>,
  siteUrl: string,
  urls: string[]
): Promise<{ unindexed: string[]; canonicalMismatch: string[]; indexedCount: number }> {
  const unindexed: string[] = [];
  const canonicalMismatch: string[] = [];
  let indexedCount = 0;
  const concurrency = 10;

  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const results = await Promise.all(
      batch.map(async url => {
        try {
          const res = await searchconsole.urlInspection.index.inspect(
            { requestBody: { inspectionUrl: url, siteUrl } },
            { timeout: 10000 }
          );
          const idx = res.data.inspectionResult?.indexStatusResult;
          return { url, idx };
        } catch {
          return { url, idx: null };
        }
      })
    );
    for (const { url, idx } of results) {
      if (!idx) continue;
      const isIndexed = idx.coverageState === 'Submitted and indexed';
      const hasMismatch = Boolean(idx.googleCanonical && idx.googleCanonical !== url);
      if (hasMismatch) {
        canonicalMismatch.push(url);
      } else if (isIndexed) {
        indexedCount++;
      } else {
        unindexed.push(url);
      }
    }
  }

  return { unindexed, canonicalMismatch, indexedCount };
}

async function runGoogleIndexing() {
  console.log('🚀 Starting Google Indexing & Search Console Sovereign Pipeline...');
  const forceReindex =
    process.argv.includes('--force') || process.env.FORCE_REINDEX === 'true';
  const unindexedMode =
    process.argv.includes('--unindexed') || process.env.PRIORITIZE_UNINDEXED === 'true';

  const credentials = getCredentials();
  if (!credentials) {
    console.error('⚠️ Google Service Account credentials not found. Skipping Google Indexing API.');
    return;
  }

  const jwtClient = new google.auth.JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: [
      'https://www.googleapis.com/auth/indexing',
      'https://www.googleapis.com/auth/webmasters',
    ],
  });

  await jwtClient.authorize();
  const indexing = google.indexing({ version: 'v3', auth: jwtClient });
  const webmasters = google.webmasters({ version: 'v3', auth: jwtClient });
  const searchconsole = google.searchconsole({ version: 'v1', auth: jwtClient });

  // 1. Discover verified properties & submit canonical sitemaps (separate quota from Indexing API)
  const sitesRes = await webmasters.sites.list().catch(() => ({ data: { siteEntry: [] } }));
  const accessibleSites = (sitesRes.data.siteEntry || []).filter(
    s => s.permissionLevel === 'siteOwner' || s.permissionLevel === 'siteFullUser'
  );
  const sitemapsToSubmit = [
    `${SITE_URL}/sitemap-index.xml`,
    `${SITE_URL}/sitemap-0.xml`,
  ];

  for (const entry of accessibleSites) {
    if (!entry.siteUrl) continue;
    for (const feedpath of sitemapsToSubmit) {
      try {
        await webmasters.sitemaps.submit({ siteUrl: entry.siteUrl, feedpath });
        console.log(`✅ GSC sitemap submitted [${entry.siteUrl}]: ${feedpath}`);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`⚠️ GSC sitemap submit warning [${entry.siteUrl}] (${feedpath}): ${msg}`);
      }
    }
  }

  // Ping WebSub RSS Hub
  await pingWebSubFeed(`${SITE_URL}/feed.xml`);

  // 2. Inspect critical URLs for live canonical / coverage health
  const preferredInspectSite =
    accessibleSites.find(s => s.siteUrl === 'sc-domain:paranjapeblueridge.com')?.siteUrl ||
    accessibleSites.find(s => s.siteUrl === `${SITE_URL}/`)?.siteUrl;

  if (preferredInspectSite) {
    const inspectTargets = [
      `${SITE_URL}/`,
      `${SITE_URL}/paranjape-blue-ridge-promenade-hinjewadi-pune`,
      `${SITE_URL}/paranjape-blue-ridge-the-altius-hinjewadi-pune`,
      `${SITE_URL}/paranjape-blue-ridge-41-hinjewadi-pune`,
      `${SITE_URL}/why-paranjape`,
      `${SITE_URL}/blue-ridge/ongoing-projects`,
    ];
    console.log(`🔍 Inspecting ${inspectTargets.length} core URLs via ${preferredInspectSite}...`);
    for (const inspectionUrl of inspectTargets) {
      try {
        const res = await searchconsole.urlInspection.index.inspect({
          requestBody: { inspectionUrl, siteUrl: preferredInspectSite },
        });
        const idx = res.data.inspectionResult?.indexStatusResult;
        console.log(
          `   • ${inspectionUrl} -> ${idx?.coverageState || 'UNKNOWN'} (googleCanonical=${idx?.googleCanonical || 'none'}, lastCrawl=${idx?.lastCrawlTime || 'never'})`
        );
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`   • Inspection skipped for ${inspectionUrl}: ${msg}`);
      }
    }
  }

  // 3. Load & prune cache against live canonical URL registry
  let rawCache: Record<string, string> = {};
  if (fs.existsSync(CACHE_FILE)) {
    try {
      rawCache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
    } catch {
      console.warn('⚠️ Cache file corrupt, starting fresh.');
      rawCache = {};
    }
  }

  const allUrls = getCanonicalIndexableUrls(SITE_URL);
  const validSet = new Set(allUrls);
  const cache = pruneCache(rawCache, validSet, forceReindex);
  console.log(
    `🧹 Pruned cache: ${Object.keys(rawCache).length} -> ${Object.keys(cache).length} valid post-hardening entries across ${allUrls.length} canonical URLs.`
  );

  // 4. Filter due canonical URLs & optionally prioritize unindexed / stale www URLs
  const now = new Date();
  const dueSet = new Set<string>();

  for (const url of allUrls) {
    const lastSubmitted = cache[url];
    if (!lastSubmitted) {
      dueSet.add(url);
    } else {
      const daysSince = (now.getTime() - new Date(lastSubmitted).getTime()) / (1000 * 3600 * 24);
      if (daysSince > REFRESH_DAYS) {
        dueSet.add(url);
      }
    }
  }

  let staleWwwUrls: string[] = [];
  if (unindexedMode && preferredInspectSite) {
    console.log(`🔎 Auditing live GSC index status across ${allUrls.length} canonical URLs...`);
    const { unindexed, canonicalMismatch, indexedCount } = await findUnindexedCanonicalUrls(
      searchconsole,
      preferredInspectSite,
      allUrls
    );
    staleWwwUrls = await discoverStaleWwwUrls(webmasters, preferredInspectSite);
    console.log(
      `📊 GSC Audit: indexed=${indexedCount}/${allUrls.length}, canonicalMismatch=${canonicalMismatch.length}, unindexed=${unindexed.length}, staleWww=${staleWwwUrls.length}`
    );
    for (const u of canonicalMismatch) dueSet.add(u);
    for (const u of unindexed) dueSet.add(u);
  } else if (forceReindex) {
    staleWwwUrls = await discoverStaleWwwUrls(webmasters, preferredInspectSite ?? undefined);
  }

  const urlsToSubmit = Array.from(new Set([...dueSet, ...staleWwwUrls]));
  console.log(`📡 Found ${urlsToSubmit.length} URLs queued for Indexing API submission (${dueSet.size} canonical + ${staleWwwUrls.length} www purge).`);
  if (urlsToSubmit.length === 0) {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2) + '\n');
    console.log('✅ All canonical URLs are up-to-date in Google Indexing cache.');
    return;
  }

  const batch = urlsToSubmit.slice(0, MAX_URLS_PER_RUN);
  console.log(`⚡ Attempting ${batch.length} URLs (daily Indexing API quota max ${MAX_URLS_PER_RUN}).`);

  let successCount = 0;
  let wwwPurgedCount = 0;
  for (const url of batch) {
    try {
      await indexing.urlNotifications.publish({
        requestBody: { url, type: 'URL_UPDATED' },
      });
      if (validSet.has(url)) {
        cache[url] = now.toISOString();
      } else {
        wwwPurgedCount++;
      }
      successCount++;
    } catch (error: unknown) {
      const errObj = error as { code?: number; errors?: Array<{ reason?: string }>; message?: string };
      if (errObj.code === 429 || errObj.errors?.[0]?.reason === 'rateLimitExceeded') {
        console.log('⏳ Google Indexing API Daily Quota reached (resets 00:00 PT / 13:30 IST). Remaining URLs stay queued.');
        break;
      } else if (errObj.code === 403) {
        console.error("❌ 403 Forbidden: The Service Account does not have 'Owner' permission.");
        break;
      } else {
        console.error(`❌ Error submitting ${url}:`, errObj.message || String(error));
      }
    }
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2) + '\n');
  console.log(
    `🎉 Google Indexing run finished: submitted=${successCount} (wwwPurged=${wwwPurgedCount}), cached=${Object.keys(cache).length}/${allUrls.length}.`
  );
}

runGoogleIndexing().catch(err => {
  console.error('❌ Fatal Google Indexing error:', err);
  process.exitCode = 1;
});
