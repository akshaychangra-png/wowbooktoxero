// Logos for the two platforms. The QuickBooks file is a wordmark sprite, so its round mark is shown
// through a cropping wrapper; the Xero file is the round mark on its own.
export const brandNames = { qb: 'QuickBooks', xero: 'Xero' };

export function BrandMark({ brand, qbClass = 'guide-qb-mark', xeroClass = 'guide-xero-mark', alt = '' }) {
  return brand === 'qb'
    ? <span className={qbClass}><img src="/quickbooks-brand.svg" alt={alt} /></span>
    : <img className={xeroClass} src="/xero-brand.svg" alt={alt} />;
}

// Builds the page metadata from a route's content module.
export function routeMetadata({ route, copy }) {
  const image = { url: 'https://wowbookswitch.com/images/wow-og-card.png', width: 1200, height: 630, alt: copy.meta.title };
  return {
    title: { absolute: copy.meta.title },
    description: copy.meta.description,
    alternates: { canonical: route.url },
    openGraph: { type: 'website', url: route.url, siteName: 'WOW BookSwitch', locale: 'en_US', title: copy.meta.title, description: copy.meta.description, images: [image] },
    twitter: { card: 'summary_large_image', title: copy.meta.title, description: copy.meta.description, images: [image.url] },
    robots: route.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}
