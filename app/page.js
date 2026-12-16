import HomePage from '@/components/home/home-page';
import { meta } from '@/content/home';

// Homepage redesign (review draft). It used to redirect to /quickbooks-desktop-to-xero.
// Robots stay noindex from the layout until this replaces the live homepage.
const url = 'https://wowbookswitch.com/';
const image = { url: url + 'og-home.jpg', width: 1200, height: 630, alt: 'WOW BookSwitch: QuickBooks and Xero migration made easy' };

export const metadata = {
  metadataBase: new URL(url),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: url },
  openGraph: { type: 'website', url, siteName: 'WOW BookSwitch', locale: 'en_US', title: meta.ogTitle, description: meta.ogDescription, images: [image] },
  twitter: { card: 'summary_large_image', title: meta.ogTitle, description: meta.ogDescription, images: [image.url] },
};

export default function Home() {
  return <HomePage />;
}
