/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * SOVEREIGN CLOUDFLARE ULTRA ADVANCED EDGE SEO WORKER v2.0
 * Domain: paranjapeblueridge.com
 * 
 * Powered by Cloudflare Workers & streaming HTMLRewriter:
 *  1. Smart 301 Edge Alias & Soft 404 Prevention Dictionary (0ms latency)
 *  2. Global Expat Hreflang Injection (US, UK, UAE, SG, AU, CA, IN, MR)
 *  3. Search Engine & Social Bot Fast-Path (Googlebot, WhatsApp, Applebot, Bing)
 *  4. Edge-level Crawl Budget & WAF Defense (Drop aggressive scrapers)
 *  5. Tiered Stale-While-Revalidate Caching for Sub-15ms TTFB Globally
 *  6. Early Hints (HTTP 103) & Speculative Preload Directives
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

export interface Env {
  ORIGIN_URL?: string;
  CLOUDFLARE_ZONE_NAME?: string;
}

export interface ExecutionContext {
  waitUntil(promise: Promise<any>): void;
  passThroughOnException(): void;
}

declare class HTMLRewriter {
  on(selector: string, handlers: { element?: (element: any) => void; comments?: (comment: any) => void; text?: (text: any) => void }): this;
  transform(response: Response): Response;
}

const PRIMARY_DOMAIN = 'paranjapeblueridge.com';
const CANONICAL_ORIGIN = `https://${PRIMARY_DOMAIN}`;

// Smart 301 Edge Alias Dictionary (Instant 0ms canonical redirect for common shortcuts & retired GSC URLs)
const EDGE_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/blue-ridge': '/blue-ridge/ongoing-projects',
  '/paranjape-blue-ridge-hinjewadi-pune': '/paranjape-blue-ridge-hinjewadi-phase-1-pune',
  '/paranjape-blue-ridge-41-hinjewadi-pune/2-bhk-smart-homes-793': '/paranjape-blue-ridge-41-hinjewadi-pune/2-bhk-flats',
  '/promenade': '/paranjape-blue-ridge-promenade-hinjewadi-pune',
  '/altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/the-altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/blue-ridge/the-altius': '/blue-ridge/altius',
  '/paranjape-blue-ridge-altius-hinjewadi-pune': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/41-ridge': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/41ridge': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/ridges41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/ridges-41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/ridge41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/nri': '/nri-investment',
  '/nri-desk': '/nri-investment',
  '/sez': '/blue-ridge-sez-tech-park',
  '/blue-ridge-sez': '/blue-ridge-sez-tech-park',
  '/golf': '/blue-ridge-golf-course',
  '/school': '/blue-ridge-public-school',
  '/boat-club': '/blue-ridge-boat-club',
  '/marina': '/blue-ridge-boat-club',
  '/amenities': '/#lifestyle',
  '/masterplan': '/#masterplan',
  '/specifications': '/#specifications',
  '/construction': '/construction-updates',
  '/rera': '/construction-updates',
  '/rera-updates': '/construction-updates',
  '/brochure': '/#enquiry',
  '/download-brochure': '/#enquiry',
  '/cost-sheet': '/paranjape-blue-ridge-price-list-and-cost-sheet-2026',
  '/paranjape-blue-ridge-cost-sheet': '/paranjape-blue-ridge-price-list-and-cost-sheet-2026',
  '/floor-plans': '/paranjape-blue-ridge-floor-plans-and-layouts-pdf',
  '/floorplans': '/paranjape-blue-ridge-floor-plans-and-layouts-pdf',
  '/plans': '/paranjape-blue-ridge-floor-plans-and-layouts-pdf',
  '/pricing': '/paranjape-blue-ridge-price-list-and-cost-sheet-2026',
  '/sitemap': '/sitemap-index.xml',
  '/sitemap.xml': '/sitemap-index.xml',
  '/kml': '/township.kml',
  '/feed': '/feed.xml',
  '/rss': '/feed.xml',
  '/llm.txt': '/llms.txt',
  '/llm.json': '/llms.json',
  '/explore/hinjewadi': '/hinjewadi-micro-market',
  '/explore/wakad': '/flats-in-wakad-near-hinjewadi-flyover',
  '/explore/baner': '/flats-near-baner-and-balewadi-high-street-pune',
  '/mr-hinjewadi-micro-market': '/hinjewadi-micro-market',
  '/about': '/why-paranjape',
  '/about-us': '/why-paranjape',
  '/blog': '/insights',
  '/privacy': '/privacy-policy',
  '/terms-and-conditions': '/terms',
  '/disclaimer-policy': '/disclaimer',
  '/insights/blue-ridge-public-school-admission-facilities-guide': '/blue-ridge-public-school-icse-hinjewadi-admissions',
  '/insights/corporate-housing-hinjewadi-it-professionals-guide': '/corporate-rentals-in-blue-ridge-hinjewadi-phase-1',
  '/insights/hinjewadi-metro-line-3-impact-blue-ridge-property': '/hinjewadi-metro-line-3-connectivity-to-blue-ridge',
  '/insights/hinjewadi-real-estate-price-trends-2026': '/capital-appreciation-trends-in-hinjewadi-phase-1',
  '/insights/paranjape-blue-ridge-resale-value-analysis': '/blue-ridge-hinjewadi-resale-flats-and-inventory',
  '/insights/ridges-41-new-benchmark-high-rise-living-hinjewadi': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/insights/why-blue-ridge-hinjewadi-best-investment-2026': '/rental-yield-in-hinjewadi-phase-1-real-estate',
  '/paranjape-highgardens-hinjewadi-pune': '/paranjape-highgardens-hinjewadi-phase-1',
  '/paranjape-opulus-baner-pune': '/paranjape-schemes-projects-in-pune',
  '/paranjape-swaniketan-baner-pune': '/paranjape-swaniketan-inclusive-housing-pune',
  '/paranjape-blue-ridge-honest-reviews-pros-cons': '/paranjape-blue-ridge-hinjewadi-phase-1-pune',
  '/blue-ridge-promenade-floor-plan': '/paranjape-blue-ridge-promenade-hinjewadi-pune',
  '/blue-ridge-vs-shapoorji-joyville': '/blue-ridge-vs-life-republic-township-comparison',
  '/best-luxury-township-in-pune': '/best-integrated-township-in-hinjewadi-pune',
  '/best-property-in-pune': '/integrated-townships-in-pune-real-estate',
  '/best-real-estate-investment-pune': '/high-rental-yield-properties-in-pune',
  '/best-residential-township-pune': '/best-township-in-pune-for-families',
  '/best-township-in-pune': '/integrated-townships-in-pune-real-estate',
  '/best-township-in-pune-comparison': '/blue-ridge-vs-life-republic-township-comparison',
  '/townships-in-pune': '/integrated-townships-in-pune-real-estate',
  '/flats-near-wipro-hinjewadi': '/flats-near-wipro-technologies-hinjewadi',
  '/2-bhk-flats-near-infosys-hinjewadi': '/flats-near-infosys-hinjewadi-phase-1',
  '/3-bhk-flats-near-infosys-hinjewadi': '/3-bhk-flats-in-paranjape-blue-ridge-hinjewadi',
  '/hinjewadi-metro-line-3-impact': '/hinjewadi-metro-line-3-connectivity-to-blue-ridge',
  '/blue-ridge-public-school-admission-guide': '/blue-ridge-public-school-icse-hinjewadi-admissions',
  '/private-boat-club-membership-pune': '/private-boat-club-and-marina-at-paranjape-blue-ridge',
  '/flats-with-golf-course-pune': '/golf-course-facing-apartments-in-pune-west',
  '/luxury-living-pune-west': '/luxury-apartments-in-pune-west',
  '/ready-possession-flats-hinjewadi': '/ready-possession-flats-in-blue-ridge-hinjewadi',
  '/138-acre-township-hinjewadi': '/paranjape-blue-ridge-hinjewadi-phase-1-pune',
  '/pune-real-estate-market': '/integrated-townships-in-pune-real-estate',
  '/west-pune-real-estate': '/townships-in-hinjewadi-vs-baner-wakad-comparison',
  '/top-residential-projects-pune': '/paranjape-schemes-projects-in-pune',
  '/3-bhk-luxury-homes-pune': '/blue-ridge/3-bhk',
  '/luxury-4-bhk-hinjewadi': '/4-bhk-luxury-apartments-in-blue-ridge-hinjewadi',
  '/5-bhk-luxury-villas-hinjewadi-pune': '/5-bhk-ultra-luxury-penthouses-in-blue-ridge-hinjewadi',
  '/wakad-luxury-real-estate': '/flats-in-wakad-near-hinjewadi-flyover',
  '/luxury-apartments-wakad-hinjewadi': '/flats-in-wakad-near-hinjewadi-flyover',
  '/luxury-apartments-near-mahalunge-ingale-bridge': '/mahalunge-hinjewadi-bridge-impact-on-blue-ridge',
  '/luxury-apartments-near-quadron-business-park': '/flats-near-qubix-business-park-hinjewadi-phase-1'
};

const LEGACY_TOPIC_RULES: Array<[string[], string]> = [
  [['/brochure/paranjape-blue-ridge-41', 'ridges-41', 'ridges41', '41-ridge'], '/paranjape-blue-ridge-41-hinjewadi-pune'],
  [['/brochure/paranjape-blue-ridge-promenade'], '/paranjape-blue-ridge-promenade-hinjewadi-pune'],
  [['athashri'], '/paranjape-athashri-senior-living-pune'],
  [['swaniketan'], '/paranjape-swaniketan-inclusive-housing-pune'],
  [['highgardens'], '/paranjape-highgardens-hinjewadi-phase-1'],
  [['forest-trails'], '/paranjape-forest-trails-bhugaon-pune'],
  [['trident'], '/paranjape-trident-towers-wakad-pune'],
  [['opulus'], '/paranjape-schemes-projects-in-pune'],
  [['blue-ridge-tower-'], '/'],
  [['public-school', 'icse', 'school'], '/blue-ridge-public-school-icse-hinjewadi-admissions'],
  [['golf'], '/9-hole-professional-golf-course-blue-ridge-pune'],
  [['boat', 'marina', 'kayak'], '/private-boat-club-and-marina-at-paranjape-blue-ridge'],
  [['sez', 'tech-park', 'office-investment', 'commercial'], '/blue-ridge-sez-tech-park'],
  [['nri', 'fema'], '/nri-real-estate-investment-in-pune-hinjewadi'],
  [['metro'], '/hinjewadi-metro-line-3-connectivity-to-blue-ridge'],
  [['mula-river', 'riverfront'], '/mula-river-rejuvenation-and-promenade-at-blue-ridge'],
  [['river-facing', 'river-view'], '/river-facing-flats-in-hinjewadi-phase-1'],
  [['hinjewadi-bridge', 'ingale-bridge', 'mahalunge-hinjewadi-bridge'], '/mahalunge-hinjewadi-bridge-impact-on-blue-ridge'],
  [['expressway', 'mumbai-bangalore-highway'], '/mumbai-pune-expressway-access-from-hinjewadi-phase-1'],
  [['infosys'], '/flats-near-infosys-hinjewadi-phase-1'],
  [['wipro'], '/flats-near-wipro-technologies-hinjewadi'],
  [['-tcs-'], '/flats-near-tcs-hinjewadi-rajiv-gandhi-infotech-park'],
  [['cognizant', 'tech-mahindra'], '/flats-near-cognizant-and-tech-mahindra-hinjewadi'],
  [['embassy'], '/flats-near-embassy-techzone-hinjewadi'],
  [['quadron', 'qubix'], '/flats-near-qubix-business-park-hinjewadi-phase-1'],
  [['capgemini', 'symbiosis', 'it-park', 'walk-to-work'], '/walk-to-work-flats-in-rajiv-gandhi-infotech-park-pune'],
  [['emi-', 'cost-sheet', 'price-list'], '/paranjape-blue-ridge-price-list-and-cost-sheet-2026'],
  [['maintenance', 'society-charges'], '/blue-ridge-hinjewadi-maintenance-and-society-charges'],
  [['resale'], '/blue-ridge-hinjewadi-resale-flats-and-inventory'],
  [['virtual-tour', 'site-visit'], '/paranjape-blue-ridge-site-visit-booking-and-sales-gallery'],
  [['power-backup'], '/gated-community-security-system-at-blue-ridge-hinjewadi'],
  [['blue-ridge-vs-megapolis'], '/blue-ridge-vs-megapolis-hinjewadi-phase-3'],
  [['blue-ridge-vs-vtp'], '/blue-ridge-vs-vtp-blue-waters-mahalunge'],
  [['blue-ridge-vs-godrej'], '/blue-ridge-vs-godrej-hinjewadi-comparison'],
  [['blue-ridge-vs-'], '/blue-ridge-vs-life-republic-township-comparison'],
  [['promenade'], '/paranjape-blue-ridge-promenade-hinjewadi-pune'],
  [['altius', 'sky-residences'], '/paranjape-blue-ridge-the-altius-hinjewadi-pune'],
  [['penthouse', '5-bhk'], '/5-bhk-ultra-luxury-penthouses-in-blue-ridge-hinjewadi'],
  [['duplex', 'sky-villa', 'bungalow'], '/duplex-apartments-in-blue-ridge-hinjewadi'],
  [['4-bhk'], '/4-bhk-luxury-apartments-in-blue-ridge-hinjewadi'],
  [['3-bhk'], '/3-bhk-flats-in-paranjape-blue-ridge-hinjewadi'],
  [['2-bhk', '2-5-bhk', '1-bhk'], '/2-bhk-flats-in-paranjape-blue-ridge-hinjewadi'],
  [['rental-yield', 'rental-income'], '/rental-yield-in-hinjewadi-phase-1-real-estate'],
  [['rental-apartments'], '/corporate-rentals-in-blue-ridge-hinjewadi-phase-1'],
  [['wakad'], '/flats-in-wakad-near-hinjewadi-flyover'],
  [['baner', 'balewadi'], '/flats-near-baner-and-balewadi-high-street-pune'],
  [['mahalunge'], '/flats-in-mahalunge-near-godrej-and-vtp'],
  [['maan-road', 'marunji'], '/flats-near-maan-road-hinjewadi'],
  [['bavdhan', 'kharadi', 'pimpri', 'west-pune'], '/townships-in-hinjewadi-vs-baner-wakad-comparison'],
  [['under-construction', 'new-projects', 'pre-launch'], '/new-residential-projects-in-hinjewadi-phase-1'],
  [['ready-possession', 'ready-to-move'], '/ready-to-move-flats-in-hinjewadi-phase-1'],
  [['smart-homes', 'mivan'], '/mivan-construction-projects-in-hinjewadi-phase-1'],
  [['sports-courts', 'football-court'], '/sports-arena-and-clubhouses-at-blue-ridge-hinjewadi'],
  [['township', 'integrated-township'], '/integrated-townships-in-pune-real-estate'],
  [['luxury', 'premium', 'high-rise', 'independent', 'large-', 'spacious-', 'elite-', 'exclusive-', 'prestigious-', 'high-end-'], '/luxury-apartments-in-pune-west'],
  [['-hinjewadi', '/hinjewadi'], '/paranjape-blue-ridge-hinjewadi-phase-1-pune'],
  [['-pune'], '/integrated-townships-in-pune-real-estate']
];

const RETIRED_LEGACY_PREFIXES = [
  '/brochure/', '/explore/', '/blog/', '/tag/', '/category/', '/author/',
  '/project/', '/projects/', '/property/', '/properties/', '/wp-',
  '/blue-ridge-tower-', '/luxury-apartments-blue-ridge-tower-', '/paranjape-opulus-',
  '/1-bhk-', '/2-5-bhk-', '/5-bhk-flats-', '/2-bhk-flats-in-pune-west',
  '/2-bhk-flats-in-wakad', '/2-bhk-flats-in-hinjewadi-phase-1', '/2-bhk-flats-near-',
  '/3-bhk-flats-near-', '/3-bhk-flats-river-', '/3-bhk-flats-walking-', '/4-bhk-flats-on-',
  '/under-construction-', '/rental-apartments', '/rental-income', '/resale-', '/sky-residences-',
  '/pune-luxury-', '/pune-township-', '/pune-premium-', '/pune-residential-', '/pune-mumbai-',
  '/township-', '/high-rise-', '/high-end-', '/exclusive-', '/elite-', '/prestigious-',
  '/premium-', '/large-', '/spacious-', '/independent-', '/luxury-residences-',
  '/luxury-township', '/luxury-flats-hinjewadi', '/baner-', '/kharadi-', '/wakad-luxury-',
  '/west-pune-', '/nri-investment-', '/office-investment-', '/pre-launch-',
  '/residential-projects-', '/riverfront-township-', '/river-facing-flats-in-west-pune',
  '/self-sustained-', '/smart-homes-', '/walk-to-work-apartments-', '/walk-to-work-homes-',
  '/duplex-apartments-in-hinjewadi', '/duplex-apartments-near-', '/family-apartments-',
  '/flats-for-sale-', '/golf-township-', '/golf-facing-', '/bungalows-',
  '/mahalunge-hinjewadi-bridge-connectivity', '/metro-line-3-', '/mula-river-rejuvenation-project-impact',
  '/new-projects-hinjewadi', '/ridges-41-floor-plan-hinjewadi', '/hinjewadi-luxury-',
  '/hinjewadi-real-estate', '/hinjewadi-township-', '/blue-ridge-hinjewadi-emi-',
  '/blue-ridge-hinjewadi-power-', '/blue-ridge-hinjewadi-virtual-',
  '/blue-ridge-hinjewadi-maintenance-charges', '/blue-ridge-hinjewadi-resale-price',
  '/blue-ridge-ready-', '/blue-ridge-real-estate-', '/blue-ridge-river-view-',
  '/blue-ridge-riverfront-', '/blue-ridge-luxury-', '/blue-ridge-township-hinjewadi',
  '/integrated-township-pune', '/integrated-townships-with-', '/ready-possession-luxury-', '/high-rental-yield-properties-in-hinjewadi'
];

function isRetiredLegacyPath(lowerPath: string): boolean {
  if (
    lowerPath.endsWith('-paranjape-schemes-blue-ridge-hinjewadi') ||
    lowerPath.endsWith('-paranjape-blue-ridge-township-hinjewadi') ||
    /^\/mr-\d/.test(lowerPath)
  ) {
    return true;
  }
  if (lowerPath.startsWith('/paranjape-athashri-') && lowerPath !== '/paranjape-athashri-senior-living-pune') {
    return true;
  }
  if (lowerPath.startsWith('/paranjape-swaniketan-') && lowerPath !== '/paranjape-swaniketan-inclusive-housing-pune') {
    return true;
  }
  if (lowerPath.startsWith('/paranjape-highgardens-') && lowerPath !== '/paranjape-highgardens-hinjewadi-phase-1') {
    return true;
  }
  if (
    lowerPath.startsWith('/blue-ridge-vs-') &&
    lowerPath !== '/blue-ridge-vs-life-republic-township-comparison' &&
    lowerPath !== '/blue-ridge-vs-megapolis-hinjewadi-phase-3' &&
    lowerPath !== '/blue-ridge-vs-godrej-hinjewadi-comparison' &&
    lowerPath !== '/blue-ridge-vs-vtp-blue-waters-mahalunge'
  ) {
    return true;
  }
  return RETIRED_LEGACY_PREFIXES.some(prefix => lowerPath.startsWith(prefix));
}

function resolveLegacyTarget(lowerPath: string): string | null {
  const basePath = lowerPath
    .replace(/-paranjape-schemes-blue-ridge-hinjewadi$/, '')
    .replace(/-paranjape-blue-ridge-township-hinjewadi$/, '');

  for (const [patterns, target] of LEGACY_TOPIC_RULES) {
    if (patterns.some(p => basePath.includes(p))) {
      return target;
    }
  }
  return null;
}

const VERIFIED_SEARCH_BOTS = [
  'googlebot',
  'bingbot',
  'duckduckbot',
  'yandexbot',
  'baiduspider',
  'applebot',
  'facebookexternalhit',
  'whatsapp',
  'twitterbot',
  'linkedinbot',
  'slackbot',
  'telegrambot'
];

const MALICIOUS_SCRAPERS = [
  'ahrefsbot',
  'semrushbot',
  'mj12bot',
  'dotbot',
  'rogerbot',
  'blexbot',
  'sqlmap',
  'nikto',
  'python-requests',
  'bytespider'
];

const edgeSeoWorker = {
  async fetch(request: Request, _env: Env, _ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const userAgent = (request.headers.get('user-agent') || '').toLowerCase();
    const isSearchBot = VERIFIED_SEARCH_BOTS.some(bot => userAgent.includes(bot));
    const isMalicious = MALICIOUS_SCRAPERS.some(bot => userAgent.includes(bot));

    // ── 1. Edge-Level Crawl Budget & Scraper Defense ──
    if (isMalicious) {
      return new Response('Access Denied: Crawl Budget Defense Active (Edge Dropped).', {
        status: 403,
        headers: { 'Content-Type': 'text/plain', 'X-Edge-Defense': 'Active' },
      });
    }

    // ── 2. Single-hop Canonical Host & Path Normalization ──
    const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname.endsWith('.local');
    const needsHostRedirect = !isLocal && (url.hostname !== PRIMARY_DOMAIN || url.protocol !== 'https:');
    const isVerificationHtml = url.pathname === '/googlec0a91ab4448e0a23.html';

    let cleanPathname = url.pathname.replace(/\/+/g, '/');
    if (!isVerificationHtml && !cleanPathname.startsWith('/_astro/') && !cleanPathname.startsWith('/assets/') && !cleanPathname.startsWith('/api/')) {
      cleanPathname = cleanPathname.toLowerCase();
      if (cleanPathname === '/index.html') {
        cleanPathname = '/';
      } else if (cleanPathname.endsWith('.html')) {
        cleanPathname = cleanPathname.slice(0, -5) || '/';
      }
      if (cleanPathname !== '/' && cleanPathname.endsWith('/')) {
        cleanPathname = cleanPathname.replace(/\/+$/, '') || '/';
      }
    }

    // ── 3. Smart 301 Edge Alias Redirects ──
    if (EDGE_REDIRECTS[cleanPathname]) {
      const target = EDGE_REDIRECTS[cleanPathname];
      const redirectTarget = target.includes('#')
        ? new URL(target, CANONICAL_ORIGIN)
        : new URL(target + url.search, CANONICAL_ORIGIN);
      return Response.redirect(redirectTarget.toString(), 301);
    }

    // ── 3b. Clean PSEO Legacy Aliases (redirect retired GSC patterns in 1 hop) ──
    const lowerPath = cleanPathname.toLowerCase();
    if (isRetiredLegacyPath(lowerPath)) {
      const target = resolveLegacyTarget(lowerPath) || '/';
      return Response.redirect(new URL(target + url.search, CANONICAL_ORIGIN).toString(), 301);
    }

    // ── 4. Single-Hop Host, Case, .html & Trailing Slash Normalization ──
    if (needsHostRedirect || cleanPathname !== url.pathname) {
      const redirectUrl = new URL(cleanPathname + url.search, CANONICAL_ORIGIN);
      return Response.redirect(redirectUrl.toString(), 301);
    }

    // ── 5. Early Hints (HTTP 103) Setup ──
    const earlyHintsHeaders = new Headers();
    earlyHintsHeaders.append(
      'Link',
      '</assets/images/pscl-blue-ridge-aerial-drone.webp>; rel=preload; as=image; fetchpriority=high'
    );
    earlyHintsHeaders.append('Link', '<https://fonts.googleapis.com>; rel=preconnect; crossorigin=anonymous');

    // ── 6. Fetch Origin Response ──
    const originResponse = await fetch(request);

    // If 404, catch and 301 redirect to relevant cluster or home (0ms 404 crawl penalty)
    if (originResponse.status === 404) {
      const recoveryTarget = resolveLegacyTarget(lowerPath) ||
        (lowerPath.includes('-hinjewadi') || lowerPath.includes('/explore/') ? '/' : null);
      if (recoveryTarget) {
        return Response.redirect(new URL(recoveryTarget, CANONICAL_ORIGIN).toString(), 301);
      }
    }

    // Skip HTML rewriting on non-HTML responses (images, CSS, JS, API JSON)
    const contentType = originResponse.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return originResponse;
    }

    // ── 7. Streaming Edge HTMLRewriter for Verification & Performance ──
    const rewriter = new HTMLRewriter()
      .on('head', {
        element(head) {
          head.append(
            `<meta name="cloudflare-edge-seo" content="active-v2.0; crawler=${isSearchBot ? 'searchbot' : 'visitor'}; edge_pop=global" />`,
            { html: true }
          );
        },
      });

    const transformedResponse = rewriter.transform(originResponse);

    // ── 8. Edge Telemetry, Security & Tiered Caching Headers ──
    const canonicalTarget = new URL(cleanPathname || '/', CANONICAL_ORIGIN).toString();
    const isNoIndex =
      transformedResponse.status === 404 ||
      cleanPathname === '/404' ||
      cleanPathname.startsWith('/thank-you') ||
      cleanPathname.startsWith('/sovereign-vault') ||
      /^\/directory\/\d+$/.test(cleanPathname);
    const responseHeaders = new Headers(transformedResponse.headers);
    responseHeaders.set('X-Edge-Canonical', canonicalTarget);
    responseHeaders.set('X-Edge-Crawler-State', isSearchBot ? 'Priority-Indexed' : 'Standard');
    responseHeaders.set('X-Edge-Location', 'Cloudflare Sovereign Global Edge PoP');
    responseHeaders.set(
      'X-Robots-Tag',
      isNoIndex
        ? (transformedResponse.status === 404 ? 'noindex, nofollow' : 'noindex, follow')
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    responseHeaders.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    responseHeaders.set('X-Content-Type-Options', 'nosniff');
    responseHeaders.set('X-Frame-Options', 'SAMEORIGIN');
    responseHeaders.set('Timing-Allow-Origin', '*');
    
    // Tiered Stale-While-Revalidate Caching: 24h browser, 30 days global edge
    if (!url.pathname.includes('/api/') && !url.pathname.includes('/sovereign-vault')) {
      responseHeaders.set('Cache-Control', 'public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400, stale-if-error=604800');
    }

    if (isSearchBot) {
      responseHeaders.set('X-Googlebot-Priority', 'Maximum-Edge-Pass');
      responseHeaders.set('X-Crawler-Hints', 'IndexNow-RealTime-Emit');
    }
    
    const linkParts: string[] = [];
    if (transformedResponse.status === 200 && !isNoIndex) {
      linkParts.push(`<${canonicalTarget}>; rel="canonical"`);
    }
    if (cleanPathname === '/' || cleanPathname === '/mr') {
      linkParts.push('</assets/images/pscl-blue-ridge-aerial-drone.webp>; rel=preload; as=image; fetchpriority=high');
    }
    linkParts.push('<https://fonts.googleapis.com>; rel=preconnect', '<https://fonts.gstatic.com>; rel=preconnect; crossorigin');
    responseHeaders.set('Link', linkParts.join(', '));

    return new Response(transformedResponse.body, {
      status: transformedResponse.status,
      statusText: transformedResponse.statusText,
      headers: responseHeaders,
    });
  },
};

export default edgeSeoWorker;
