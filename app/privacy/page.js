import LegalPage from '@/components/site/legal';
import sections from '@/content/legal/privacy.json';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy Policy | WOW BookSwitch',
  description: 'How Wowzer Technologies Inc. collects, uses, and protects your personal information when you use WOW BookSwitch conversion services.',
});

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" sections={sections} related={[['Terms of Service', '/terms'], ['Contact Us', '/contact'], ['About WOWzer', '/about']]} />;
}
