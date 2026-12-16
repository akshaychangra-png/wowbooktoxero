import { Section, Tiles, Faq, Closing, Check, Arrow } from '@/components/site/shell';
import ContactForm from '@/components/site/contact-form';
import { quoteUrl, callUrl } from '@/lib/site';

// The contact sections, word for word from wowbookswitch.com/contact (Dec 2026). The live /get-quote page repeats
// them under its calculator, so both pages render them from here.
export const faqs = [
  ['Which platforms do you support?', 'Xero and QuickBooks Online. Available globally.'],
  ['Do you have a reseller or partner program?', 'Yes. We work with accounting firms and MSPs who want to offer WOW to their clients. Email support@wowzer.tech with "Partnership" in the subject line.'],
];
const paths = [
  ['Book a demo', 'See WOW BookSwitch in action with a 20-minute walkthrough. We\'ll show you how the migration process works — live, for your specific platform.', 'recommendation', 'Book a demo', callUrl, 'Contact us to schedule a time'],
  ['Get a migration quote', 'Use our pricing calculator to get an instant quote for migrating your QuickBooks Desktop or Xero file.', 'custom-reports', 'Get quote', quoteUrl, 'Instant online quote'],
  ['General Enquiry', 'Have a question about features, compliance, data residency, or anything else? Drop us an email and our team will respond within a few business hours.', 'secure-upload', 'Email us', 'mailto:support@wowzer.tech', 'support@wowzer.tech'],
];
const steps = [
  ['You pick a time', <>Email us at <a href="mailto:support@wowzer.tech">support@wowzer.tech</a> with your preferred time, or use the contact form. We&apos;ll confirm within a few hours.</>],
  ['We run a 20-minute live demo', 'Screen share. We walk through the migration process, show you what gets converted, and answer your questions live.'],
  ['You get a personalised quote', 'After the demo, we\'ll give you a tailored quote based on your file complexity. No pressure, no hard sell.'],
];


export default function ContactSections() {
  return <>
    <Section eyebrow="How can we help?" title="Pick the fastest path for you.">
      <Tiles items={paths.map(([title, text, icon, label, href, note]) => [title, text, icon, <div key="a" className="sp-actions"><a className="hp-btn hp-btn-dark" href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{label}<Arrow /></a><small style={{ alignSelf: 'center', color: 'var(--muted)', fontWeight: 600 }}>{note}</small></div>])} />
    </Section>
    <Section eyebrow="Get in touch" title="Send us a message." intro="Our team responds to all enquiries during business hours. We typically reply within 2–4 hours." tone="white" id="message">
      <div className="sp-contact">
        <aside className="sp-info">
          <dl>
            <div><dt>Company</dt><dd>Wowzer Technologies</dd></div>
            <div><dt>Email</dt><dd><a href="mailto:support@wowzer.tech">support@wowzer.tech</a></dd></div>
            <div><dt>Phone</dt><dd><a href="tel:+18662522604">+1 (866) 252-2604</a></dd></div>
            <div><dt>Address</dt><dd>45 – 15898 27 Avenue<br />Surrey, British Columbia<br />V3Z 0T2, Canada</dd></div>
          </dl>
          <ul>{['95% accuracy guarantee', '1-3 day turnaround', 'CPA-reviewed migrations'].map(item => <li key={item}><Check />{item}</li>)}</ul>
        </aside>
        <ContactForm />
      </div>
    </Section>
    <Section eyebrow="Book a demo" title="What to expect from a demo." intro="No slides, no pitch decks — just a live walkthrough of the actual product." tone="dark">
      <ol className="sp-steps" data-reveal>{steps.map(([title, text], k) => <li key={title}><b>{k + 1}</b><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <div className="sp-actions"><a className="hp-btn hp-btn-light" href={callUrl} target="_blank" rel="noopener noreferrer">Book a demo<Arrow /></a></div>
    </Section>
    <Faq lead="Quick answers to common questions about WOW BookSwitch." items={faqs} />
    <Closing title="Ready to migrate with confidence?" text="Book a quick 20-minute walkthrough, or get an instant migration quote." />
  </>;
}
