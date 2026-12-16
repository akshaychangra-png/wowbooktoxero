import { SITE, INDEXABLE } from '@/lib/seo';
import { allPaths } from '@/lib/pages';

// Lists every page (site pages, the four service routes and all blog articles).
// While the preview is noindex the sitemap stays empty; set WOW_ENABLE_INDEXING=true at launch (lib/site.js).
// With indexing on it lists the same 98 URLs as the live wowbookswitch.com/sitemap.xml (Dec 2026): the homepage
// without a trailing slash, and the HTML site directory (/sitemap) left out, as live does.
export default function sitemap() {
  if (!INDEXABLE) return [];
  return allPaths.filter(({ path }) => path !== '/sitemap')
    .map(({ path, lastModified }) => ({ url: path === '/' ? SITE : SITE + path, ...(lastModified && { lastModified }) }));
}
