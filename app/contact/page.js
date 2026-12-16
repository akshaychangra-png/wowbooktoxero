import SitePage, { Hero, Arrow } from '@/components/site/shell';
import ContactSections, { faqs } from '@/components/site/contact-sections';
import { pageMetadata } from '@/lib/seo';
import { callUrl } from '@/lib/site';

// Copy is word for word from wowbookswitch.com/contact (Dec 2026).
export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Us | WOW BookSwitch',
  description: 'Get in touch with the WOW BookSwitch team for questions about accounting data migration, pricing, or support.',
});

export default function ContactPage() {
  return <SitePage crumbs={[['Home', '/'], ['Contact Us', '/contact']]} schema={[
    { '@type': 'ContactPage', name: 'Contact WOW BookSwitch', url: 'https://wowbookswitch.com/contact' },
    { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ]}>
    <Hero eyebrow="We reply within a few hours" title="Talk to the team." lead="Whether you want a live demo, have a question about pricing, or just want to understand if WOW is right for you — we're here." actions={false} floats={['recommendation', 'secure-upload', 'verified', 'custom-reports']} compact>
      <div className="sp-actions hp-rise" data-reveal><a className="hp-btn hp-btn-primary" href="#message">Send us a message<Arrow /></a><a className="hp-btn sp-btn-glass" href={callUrl} target="_blank" rel="noopener noreferrer">Book a demo</a></div>
    </Hero>
    <ContactSections />
  </SitePage>;
}
