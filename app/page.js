import HomePage from '@/components/home/home-page';
import { meta } from '@/content/home';
import { OG_IMAGE, INDEXABLE } from '@/lib/site';

// Homepage redesign (review draft). It used to redirect to /quickbooks-desktop-to-xero.
// Robots follow the launch switch (WOW_ENABLE_INDEXING), like every other page.
const url = 'https://wowbookswitch.com/';
const image = { url: OG_IMAGE, width: 1200, height: 630, alt: 'WOW BookSwitch: accounting software migration made easy' };

export const metadata = {
  metadataBase: new URL(url),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: url },
  openGraph: { type: 'website', url, siteName: 'WOW BookSwitch', locale: 'en_US', title: meta.ogTitle, description: meta.ogDescription, images: [image] },
  twitter: { card: 'summary_large_image', title: meta.ogTitle, description: meta.ogDescription, images: [image.url] },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
};

export default function Home() {
  return <HomePage />;
}
