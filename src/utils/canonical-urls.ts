import { projects, articles } from '../data/master-data';
import { generatePseoUrls } from '../data/seo-matrix';
import { blueRidgeClusters } from '../data/cms/clusters';
import { getAllPosts } from './mdxUtils';

export const CANONICAL_SITE_URL = 'https://paranjapeblueridge.com';

const CORE_STATIC_PATHS = [
  '/',
  '/mr',
  '/blue-ridge/ongoing-projects',
  '/blue-ridge/2-bhk',
  '/blue-ridge/3-bhk',
  '/blue-ridge/4-bhk',
  '/why-paranjape',
  '/hinjewadi-micro-market',
  '/nri-investment',
  '/construction-updates',
  '/blue-ridge-golf-course',
  '/blue-ridge-boat-club',
  '/blue-ridge-public-school',
  '/blue-ridge-sez-tech-park',
  '/insights',
  '/journal',
  '/directory',
  '/html-sitemap',
  '/privacy-policy',
  '/terms',
  '/disclaimer'
];

/**
 * Returns the deduplicated list of all indexable canonical apex URLs,
 * prioritized with flagship towers, core clusters, and insights first.
 */
export function getCanonicalIndexableUrls(siteUrl: string = CANONICAL_SITE_URL): string[] {
  const seen = new Set<string>();
  const addPath = (routePath: string) => {
    const normalized = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
    seen.add(`${siteUrl}${normalized}`);
  };

  CORE_STATIC_PATHS.forEach(addPath);

  blueRidgeClusters.forEach(cluster => {
    addPath(`/blue-ridge/${cluster.slug}`);
  });

  projects.forEach(p => {
    addPath(`/${p.slug}`);
    addPath(`/mr-${p.slug}`);
    p.configurations?.forEach(c => {
      addPath(`/${p.slug}/${c.slug}`);
      addPath(`/mr-${p.slug}/${c.slug}`);
    });
  });

  articles.forEach(a => addPath(`/insights/${a.slug}`));
  getAllPosts().forEach(p => addPath(`/insights/${p.slug}`));
  generatePseoUrls().forEach(p => addPath(`/${p.slug}`));

  return Array.from(seen);
}
