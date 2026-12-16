import LegalPage from '@/components/site/legal';
import sections from '@/content/legal/terms.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/terms',
  title: 'Terms of Service | WOW BookSwitch by WOWzer Technologies',
  description: 'Terms of Service for WOW BookSwitch: pricing, money-back and accuracy guarantees, customer duties, liability and disputes. Contact us with any questions.',
});

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" path="/terms" sections={sections} related={[['Privacy Policy', '/privacy'], ['Contact Us', '/contact'], ['Get a quote', '/get-quote']]} />;
}
