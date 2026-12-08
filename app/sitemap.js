import { route } from './quickbooks-desktop-to-xero/content';

export default function sitemap() {
  return route.indexable ? [{ url: route.url }] : [];
}
