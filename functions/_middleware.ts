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
  '/promenade': '/paranjape-blue-ridge-promenade-hinjewadi-pune',
  '/altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/the-altius': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/blue-ridge/the-altius': '/blue-ridge/altius',
  '/paranjape-blue-ridge-altius-hinjewadi-pune': '/paranjape-blue-ridge-the-altius-hinjewadi-pune',
  '/ridges41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/ridges-41': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/41-ridge': '/paranjape-blue-ridge-41-hinjewadi-pune',
  '/41ridge': '/paranjape-blue-ridge-41-hinjewadi-pune',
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
  '/cost-sheet': '/#enquiry',
  '/floor-plans': '/#residences',
  '/floorplans': '/#residences',
  '/plans': '/#residences',
  '/pricing': '/#residences',
  '/sitemap': '/sitemap-index.xml',
  '/sitemap.xml': '/sitemap-index.xml',
  '/feed': '/feed.xml',
  '/rss': '/feed.xml',
  '/llm.txt': '/llms.txt',
  '/llm.json': '/llms.json',
  '/explore/hinjewadi': '/hinjewadi-micro-market',
  '/explore/wakad': '/flats-in-wakad-near-hinjewadi-flyover',
  '/explore/baner': '/flats-near-baner-and-balewadi-high-street-pune',
  '/mr-hinjewadi-micro-market': '/hinjewadi-micro-market'
};

const VERIFIED_SEARCH_BOTS = [
  'googlebot',
  'bingbot',
  'duckduckbot',
  'yandexbot',
  'baiduspider',
  'applebot',
  'applebot-extended',
  'gptbot',
  'oai-searchbot',
  'perplexitybot',
  'claudebot',
  'claude-web',
  'cohere-ai',
  'amazonbot',
  'meta-externalagent',
  'facebookexternalhit',
  'whatsapp',
  'twitterbot',
  'linkedinbot'
];

function resolveLegacyTarget(lowerPath: string): string | null {
  if (
    lowerPath.includes('duplex') ||
    lowerPath.includes('penthouse') ||
    lowerPath.includes('altius') ||
    lowerPath.includes('4-bhk') ||
    lowerPath.includes('5-bhk') ||
    lowerPath.includes('sky-villa')
  ) {
    return '/paranjape-blue-ridge-the-altius-hinjewadi-pune';
  }
  if (
    lowerPath.includes('promenade') ||
    lowerPath.includes('river-facing') ||
    lowerPath.includes('3-bhk')
  ) {
    return '/paranjape-blue-ridge-promenade-hinjewadi-pune';
  }
  if (
    lowerPath.includes('ridges-41') ||
    lowerPath.includes('ridges41') ||
    lowerPath.includes('41-ridge') ||
    lowerPath.includes('2-bhk') ||
    lowerPath.includes('smart-homes') ||
    lowerPath.includes('mivan')
  ) {
    return '/paranjape-blue-ridge-41-hinjewadi-pune';
  }
  if (lowerPath.includes('school') || lowerPath.includes('icse')) {
    return '/blue-ridge-public-school';
  }
  if (lowerPath.includes('golf')) {
    return '/blue-ridge-golf-course';
  }
  if (lowerPath.includes('boat') || lowerPath.includes('marina') || lowerPath.includes('kayak')) {
    return '/blue-ridge-boat-club';
  }
  if (lowerPath.includes('sez') || lowerPath.includes('tech-park') || lowerPath.includes('commercial')) {
    return '/blue-ridge-sez-tech-park';
  }
  if (lowerPath.includes('nri') || lowerPath.includes('fema')) {
    return '/nri-investment';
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

  // Single-hop canonical path normalization (scheme, host, lowercase, .html strip, trailing slash, aliases)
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

  if (
    cleanPath.endsWith('-paranjape-schemes-blue-ridge-hinjewadi') ||
    cleanPath.endsWith('-paranjape-blue-ridge-township-hinjewadi')
  ) {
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
