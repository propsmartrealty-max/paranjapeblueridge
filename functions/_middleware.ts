// Cloudflare Pages Functions - Enterprise Edge Middleware
// Domain: paranjapeblueridge.com

interface Env {
  ORIGIN_URL?: string;
}

const CANONICAL_HOST = 'paranjapeblueridge.com';
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

const STATIC_PASSTHROUGH_EXACT = new Set([
  '/googlec0a91ab4448e0a23.html',
  '/37ed22dc3eab4b13b1cd3f21975e533c.txt',
  '/robots.txt',
  '/manifest.json',
  '/sitemap-index.xml',
  '/sitemap-0.xml',
  '/feed.xml',
  '/google-products.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/llms.json',
  '/favicon.ico',
  '/favicon.png',
  '/favicon.svg',
  '/apple-icon.png',
  '/sw.js',
  '/security.txt',
  '/browserconfig.xml',
  '/humans.txt',
  '/township.kml'
]);

const EDGE_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/blue-ridge': '/blue-ridge/ongoing-projects',
  '/paranjape-blue-ridge-hinjewadi-pune': '/paranjape-blue-ridge-hinjewadi-phase-1-pune',
  '/paranjape-blue-ridge-41-hinjewadi-pune/2-bhk-smart-homes-793': '/paranjape-blue-ridge-41-hinjewadi-pune/2-bhk-flats',
  '/promenade': '/paranjape-blue-ridge-promenade-hinjewadi-pune',
  '/altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/the-altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/blue-ridge/promenade': '/paranjape-blue-ridge-promenade-hinjewadi-pune',
  '/blue-ridge/altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/blue-ridge/the-altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/blue-ridge/ridges-41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/paranjape-blue-ridge-altius-hinjewadi-pune': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/ridges41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/ridges-41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/41-ridge': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/41ridge': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/ridge41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/sez': '/blue-ridge-sez-tech-park',
  '/blue-ridge-sez': '/blue-ridge-sez-tech-park',
  '/golf': '/blue-ridge-golf-course',
  '/school': '/blue-ridge-public-school',
  '/boat-club': '/blue-ridge-boat-club',
  '/marina': '/blue-ridge-boat-club',
  '/amenities': '/#lifestyle',
  '/masterplan': '/#masterplan',
  '/specifications': '/#specifications',
  '/nri': '/nri-investment',
  '/nri-desk': '/nri-investment',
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
  // Historical GSC & Retired Insights
  '/insights/blue-ridge-public-school-admission-facilities-guide': '/blue-ridge-public-school-icse-hinjewadi-admissions',
  '/insights/corporate-housing-hinjewadi-it-professionals-guide': '/corporate-rentals-in-blue-ridge-hinjewadi-phase-1',
  '/insights/hinjewadi-metro-line-3-impact-blue-ridge-property': '/hinjewadi-metro-line-3-connectivity-to-blue-ridge',
  '/insights/hinjewadi-real-estate-price-trends-2026': '/capital-appreciation-trends-in-hinjewadi-phase-1',
  '/insights/paranjape-blue-ridge-resale-value-analysis': '/blue-ridge-hinjewadi-resale-flats-and-inventory',
  '/insights/ridges-41-new-benchmark-high-rise-living-hinjewadi': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/insights/why-blue-ridge-hinjewadi-best-investment-2026': '/rental-yield-in-hinjewadi-phase-1-real-estate',
  // Historical GSC Exact Slugs & Retired PSEO Links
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

const VERIFIED_SEARCH_BOTS = [
  'googlebot',
  'google-inspectiontool',
  'googleother',
  'google-extended',
  'google-site-verification',
  'storebot-google',
  'adsbot-google',
  'mediapartners-google',
  'apis-google',
  'feedfetcher-google',
  'bingbot',
  'duckduckbot',
  'yandexbot',
  'baiduspider',
  'applebot',
  'applebot-extended',
  'gptbot',
  'chatgpt-user',
  'oai-searchbot',
  'perplexitybot',
  'perplexity-user',
  'claudebot',
  'claude-web',
  'mistralai-user',
  'cohere-ai',
  'amazonbot',
  'meta-externalagent',
  'facebookexternalhit',
  'whatsapp',
  'twitterbot',
  'linkedinbot'
];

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
  '/brochure/',
  '/explore/',
  '/blog/',
  '/tag/',
  '/category/',
  '/author/',
  '/project/',
  '/projects/',
  '/property/',
  '/properties/',
  '/wp-',
  '/blue-ridge-tower-',
  '/luxury-apartments-blue-ridge-tower-',
  '/paranjape-opulus-',
  '/1-bhk-',
  '/2-5-bhk-',
  '/5-bhk-flats-',
  '/2-bhk-flats-in-pune-west',
  '/2-bhk-flats-in-wakad',
  '/2-bhk-flats-in-hinjewadi-phase-1',
  '/2-bhk-flats-near-',
  '/3-bhk-flats-near-',
  '/3-bhk-flats-river-',
  '/3-bhk-flats-walking-',
  '/4-bhk-flats-on-',
  '/under-construction-',
  '/rental-apartments',
  '/rental-income',
  '/resale-',
  '/sky-residences-',
  '/pune-luxury-',
  '/pune-township-',
  '/pune-premium-',
  '/pune-residential-',
  '/pune-mumbai-',
  '/township-',
  '/high-rise-',
  '/high-end-',
  '/exclusive-',
  '/elite-',
  '/prestigious-',
  '/premium-',
  '/large-',
  '/spacious-',
  '/independent-',
  '/luxury-residences-',
  '/luxury-township',
  '/luxury-flats-hinjewadi',
  '/baner-',
  '/kharadi-',
  '/wakad-luxury-',
  '/west-pune-',
  '/nri-investment-',
  '/office-investment-',
  '/pre-launch-',
  '/residential-projects-',
  '/riverfront-township-',
  '/river-facing-flats-in-west-pune',
  '/self-sustained-',
  '/smart-homes-',
  '/walk-to-work-apartments-',
  '/walk-to-work-homes-',
  '/duplex-apartments-in-hinjewadi',
  '/duplex-apartments-near-',
  '/family-apartments-',
  '/flats-for-sale-',
  '/golf-township-',
  '/golf-facing-',
  '/bungalows-',
  '/mahalunge-hinjewadi-bridge-connectivity',
  '/metro-line-3-',
  '/mula-river-rejuvenation-project-impact',
  '/new-projects-hinjewadi',
  '/ridges-41-floor-plan-hinjewadi',
  '/hinjewadi-luxury-',
  '/hinjewadi-real-estate',
  '/hinjewadi-township-',
  '/blue-ridge-hinjewadi-emi-',
  '/blue-ridge-hinjewadi-power-',
  '/blue-ridge-hinjewadi-virtual-',
  '/blue-ridge-hinjewadi-maintenance-charges',
  '/blue-ridge-hinjewadi-resale-price',
  '/blue-ridge-ready-',
  '/blue-ridge-real-estate-',
  '/blue-ridge-river-view-',
  '/blue-ridge-riverfront-',
  '/blue-ridge-luxury-',
  '/blue-ridge-township-hinjewadi',
  '/integrated-township-pune',
  '/integrated-townships-with-',
  '/ready-possession-luxury-',
  '/high-rental-yield-properties-in-hinjewadi'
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

function buildCanonicalRedirectUrl(dest: string, search: string): string {
  if (dest.includes('#')) {
    return new URL(dest, CANONICAL_ORIGIN).toString();
  }
  return new URL(dest + search, CANONICAL_ORIGIN).toString();
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const userAgent = (context.request.headers.get('user-agent') || '').toLowerCase();
  const isSearchBot = VERIFIED_SEARCH_BOTS.some(bot => userAgent.includes(bot));
  const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname.endsWith('.local');
  const needsHostRedirect = !isLocal && (url.hostname !== CANONICAL_HOST || url.protocol !== 'https:');

  const isStaticAsset =
    url.pathname.startsWith('/_astro/') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/.well-known/') ||
    STATIC_PASSTHROUGH_EXACT.has(url.pathname);

  if (url.pathname.startsWith('/api/')) {
    return context.next();
  }

  if (isStaticAsset) {
    if (needsHostRedirect) {
      return Response.redirect(new URL(url.pathname + url.search, CANONICAL_ORIGIN).toString(), 301);
    }
    return context.next();
  }

  // Single-hop canonical path normalization (scheme, host, lowercase, .html strip, trailing slash, aliases, retired GSC slugs)
  let cleanPath = url.pathname.replace(/\/+/g, '/').toLowerCase();
  if (cleanPath === '/index.html') {
    cleanPath = '/';
  } else if (cleanPath.endsWith('.html')) {
    cleanPath = cleanPath.slice(0, -5) || '/';
  }
  if (cleanPath !== '/' && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.replace(/\/+$/, '') || '/';
  }

  if (EDGE_REDIRECTS[cleanPath]) {
    return Response.redirect(buildCanonicalRedirectUrl(EDGE_REDIRECTS[cleanPath], url.search), 301);
  }

  if (isRetiredLegacyPath(cleanPath)) {
    const legacyTarget = resolveLegacyTarget(cleanPath) || '/';
    return Response.redirect(buildCanonicalRedirectUrl(legacyTarget, url.search), 301);
  }

  if (needsHostRedirect || cleanPath !== url.pathname) {
    return Response.redirect(buildCanonicalRedirectUrl(cleanPath, url.search), 301);
  }

  // Pass through to static asset / origin
  const response = await context.next();

  // If origin returns 404, catch and 301 redirect known legacy paths or mark as noindex
  if (response.status === 404) {
    const recoveryTarget = resolveLegacyTarget(cleanPath) ||
      (cleanPath.includes('-hinjewadi') || cleanPath.includes('/explore/') ? '/' : null);
    if (recoveryTarget) {
      return Response.redirect(buildCanonicalRedirectUrl(recoveryTarget, ''), 301);
    }
  }

  const headers = new Headers(response.headers);
  const contentType = response.headers.get('content-type') || '';
  const isHtml = contentType.includes('text/html');
  const isNoIndex =
    response.status === 404 ||
    cleanPath === '/404' ||
    cleanPath.startsWith('/thank-you') ||
    cleanPath.startsWith('/sovereign-vault') ||
    /^\/directory\/\d+$/.test(cleanPath);

  if (isHtml) {
    const linkParts: string[] = [];
    if (response.status === 200 && !isNoIndex) {
      linkParts.push(`<${CANONICAL_ORIGIN}${cleanPath}>; rel="canonical"`);
    }
    if (cleanPath === '/' || cleanPath === '/mr') {
      linkParts.push('</assets/images/pscl-blue-ridge-aerial-drone.webp>; rel=preload; as=image; fetchpriority=high');
    }
    linkParts.push(
      '<https://fonts.googleapis.com>; rel=preconnect',
      '<https://fonts.gstatic.com>; rel=preconnect; crossorigin'
    );
    headers.set('Link', linkParts.join(', '));

    if (isNoIndex) {
      headers.set('X-Robots-Tag', response.status === 404 ? 'noindex, nofollow' : 'noindex, follow');
    } else if (isSearchBot) {
      headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      headers.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
    }
  }

  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self)');
  headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');

  const baseResponse = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });

  if (isHtml) {
    const rewriter = new HTMLRewriter()
      .on('img', {
        element(el) {
          const src = el.getAttribute('src') || '';
          if (src.includes('drone') || el.getAttribute('fetchpriority') === 'high') {
            el.setAttribute('fetchpriority', 'high');
            el.removeAttribute('loading');
          } else {
            if (!el.hasAttribute('loading')) el.setAttribute('loading', 'lazy');
            if (!el.hasAttribute('decoding')) el.setAttribute('decoding', 'async');
          }
        }
      })
      .on('a', {
        element(el) {
          const href = el.getAttribute('href') || '';
          if (href.startsWith('http://') || href.startsWith('https://')) {
            if (!href.includes('paranjapeblueridge.com')) {
              const rel = el.getAttribute('rel') || '';
              if (!rel.includes('noopener')) {
                el.setAttribute('rel', (rel ? rel + ' ' : '') + 'noopener noreferrer');
              }
            }
          }
        }
      });

    return rewriter.transform(baseResponse);
  }

  return baseResponse;
};
