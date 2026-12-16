// Shared SEO helpers for the site pages (About, Contact, legal, resources, blog).
// Follows the person's SEO checklist: absolute self-canonical, Open Graph with a 1200x630 image,
// summary_large_image Twitter card, and BreadcrumbList JSON-LD. Pages stay noindex until launch.
import { SITE, OG_IMAGE, INDEXABLE } from '@/lib/site';

export { SITE, OG_IMAGE, INDEXABLE };

export function pageMetadata({ path, title, description, image = OG_IMAGE, imageAlt, type = 'website', published, social }) {
  const url = SITE + path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type, url, siteName: 'WOW BookSwitch', locale: 'en_US', title: social ?? title, description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }],
      ...(published && { publishedTime: published }),
    },
    twitter: { card: 'summary_large_image', title: social ?? title, description, images: [image] },
    robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const organization = {
  '@type': 'Organization',
  name: 'WOWzer Technologies Inc.',
  url: SITE,
  logo: SITE + '/wow-logo-dark.svg',
  contactPoint: { '@type': 'ContactPoint', email: 'support@wowzer.tech', telephone: '+1-866-252-2604', contactType: 'customer service' },
  address: { '@type': 'PostalAddress', streetAddress: '45 – 15898 27 Avenue', addressLocality: 'Surrey', addressRegion: 'BC', postalCode: 'V3Z 0T2', addressCountry: 'CA' },
  sameAs: ['https://www.linkedin.com/company/wowzer-technologies/', 'https://www.instagram.com/wowzertechnologies/', 'https://www.facebook.com/BestCloudAccounting/'],
};

export function breadcrumbSchema(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: SITE + path })),
  };
}

export function JsonLd({ graph }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}
