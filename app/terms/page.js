import LegalPage from '@/components/site/legal';
import sections from '@/content/legal/terms.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/terms',
  title: 'Terms & Conditions | WOW BookSwitch',
  description: 'Terms and conditions for WOW BookSwitch accounting data conversion and migration services by Wowzer Technologies Inc.',
});

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" path="/terms" sections={sections} related={[['Privacy Policy', '/privacy'], ['Contact Us', '/contact'], ['Get a quote', '/get-quote']]} />;
}
