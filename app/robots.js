import { SITE, INDEXABLE } from '@/lib/seo';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(INDEXABLE && { sitemap: SITE + '/sitemap.xml' }),
  };
}
