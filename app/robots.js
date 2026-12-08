import { route } from './quickbooks-desktop-to-xero/content';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(route.indexable && { sitemap: new URL('/sitemap.xml', route.url).href }),
  };
}
