import { getCanonicalIndexableUrls, CANONICAL_SITE_URL } from '../src/utils/canonical-urls';

const SITE_URL = CANONICAL_SITE_URL;
const INDEXNOW_KEY = '37ed22dc3eab4b13b1cd3f21975e533c';

async function submitToEndpoint(endpoint: string, payload: object): Promise<{ endpoint: string; ok: boolean; status?: number; error?: string }> {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return { endpoint, ok: res.ok || res.status === 200 || res.status === 202, status: res.status };
  } catch (err: unknown) {
    return {
      endpoint,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

async function triggerIndexNow() {
  console.log('⚡ Starting IndexNow API Sweep for Bing, DuckDuckGo & Yandex...');

  const urls = getCanonicalIndexableUrls(SITE_URL);
  console.log(`📡 Collected ${urls.length} canonical URLs for IndexNow submission.`);

  const BATCH_SIZE = 9500;
  let primaryAccepted = true;

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const urlBatch = urls.slice(i, i + BATCH_SIZE);
    console.log(`📡 Submitting batch ${Math.floor(i / BATCH_SIZE) + 1} (${urlBatch.length} URLs)...`);

    const payload = {
      host: 'paranjapeblueridge.com',
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList: urlBatch,
    };

    const [indexNowRes, bingRes, yandexRes] = await Promise.all([
      submitToEndpoint('https://api.indexnow.org/indexnow', payload),
      submitToEndpoint('https://www.bing.com/indexnow', payload),
      submitToEndpoint('https://yandex.com/indexnow', payload),
    ]);

    console.log(`   • api.indexnow.org: ${indexNowRes.ok ? `HTTP ${indexNowRes.status}` : `failed (${indexNowRes.status ?? indexNowRes.error})`}`);
    console.log(`   • www.bing.com/indexnow: ${bingRes.ok ? `HTTP ${bingRes.status}` : `failed (${bingRes.status ?? bingRes.error})`}`);
    if (yandexRes.ok) {
      console.log(`   • yandex.com/indexnow: HTTP ${yandexRes.status}`);
    } else {
      console.warn(`   ⚠️ yandex.com/indexnow optional mirror unreachable (${yandexRes.status ?? yandexRes.error}); IndexNow network shares submissions automatically.`);
    }

    if (!indexNowRes.ok && !bingRes.ok) {
      primaryAccepted = false;
    }
  }

  if (primaryAccepted) {
    console.log(`✅ IndexNow network accepted all ${urls.length} canonical URLs.`);
  } else {
    console.error('❌ Both primary IndexNow endpoints failed.');
    process.exitCode = 1;
  }
}

triggerIndexNow().catch(err => {
  console.error('❌ Fatal IndexNow error:', err);
  process.exitCode = 1;
});
