import LegalPage from '@/components/site/legal';
import sections from '@/content/legal/privacy.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy Policy | WOW BookSwitch by WOWzer Technologies',
  description: 'Privacy Policy for WOW BookSwitch: what data we collect, how we use and protect it, retention, and your PIPEDA and US privacy rights. Contact us with questions.',
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" sections={sections} related={[['Terms of Service', '/terms'], ['Contact Us', '/contact'], ['About WOWzer', '/about']]} />;
}
