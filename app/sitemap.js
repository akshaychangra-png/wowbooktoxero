import { SITE, INDEXABLE } from '@/lib/seo';
import { allPaths } from '@/lib/pages';

// Lists every page (site pages, the four service routes and all blog articles).
// While the preview is noindex the sitemap stays empty; set WOW_ENABLE_INDEXING=true at launch (lib/site.js).
export default function sitemap() {
  return INDEXABLE ? allPaths.map(({ path, lastModified }) => ({ url: SITE + path, ...(lastModified && { lastModified }) })) : [];
}
