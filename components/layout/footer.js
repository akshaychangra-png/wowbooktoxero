// Site-wide footer. Every link and the legal text are kept as on the live site (internal links matter for SEO);
// social profiles are the ones the live footer links to.
const groups = {
  Services: [
    ['QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero'],
    ['QuickBooks Desktop to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online'],
    ['Xero to QuickBooks Online', '/xero-to-quickbooks-online'],
    ['QuickBooks Online to Xero', '/quickbooks-online-to-xero'],
  ],
  Platform: [['Solutions', '/solutions'], ['How it works', '/#process'], ['Get a quote', '/get-quote']],
  Resources: [['Blog', '/resources/blog'], ['News', '/resources/news']],
  Company: [['About', '/about'], ['Contact Us', '/contact'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']],
};

const social = [
  ['LinkedIn', 'https://www.linkedin.com/company/wowzer-technologies/',
    'M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-1.66-4.54-3.87-4.54a3.34 3.34 0 0 0-3.03 1.67V8.5h-3.24V20h3.37v-5.7c0-1.5.28-2.95 2.14-2.95 1.83 0 1.86 1.71 1.86 3.05V20h3.37l-.6-6.6Z'],
  ['Instagram', 'https://www.instagram.com/wowzertechnologies/',
    'M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm5-9.2a1.12 1.12 0 1 0 0 2.24 1.12 1.12 0 0 0 0-2.24ZM12 3.6c2.73 0 3.06 0 4.13.06 1 .05 1.54.21 1.9.35.48.19.82.41 1.18.77.36.36.58.7.77 1.18.14.36.3.9.35 1.9.05 1.07.06 1.4.06 4.14s0 3.06-.06 4.13c-.05 1-.21 1.54-.35 1.9-.19.48-.41.82-.77 1.18-.36.36-.7.58-1.18.77-.36.14-.9.3-1.9.35-1.07.05-1.4.06-4.13.06s-3.07 0-4.14-.06c-1-.05-1.54-.21-1.9-.35a3.17 3.17 0 0 1-1.18-.77 3.17 3.17 0 0 1-.77-1.18c-.14-.36-.3-.9-.35-1.9C3.61 15.07 3.6 14.74 3.6 12s0-3.07.06-4.14c.05-1 .21-1.54.35-1.9.19-.48.41-.82.77-1.18.36-.36.7-.58 1.18-.77.36-.14.9-.3 1.9-.35C8.93 3.61 9.26 3.6 12 3.6Z'],
  ['Facebook', 'https://www.facebook.com/BestCloudAccounting/',
    'M13.5 21v-7.6h2.56l.38-2.97H13.5V8.54c0-.86.24-1.44 1.47-1.44h1.57V4.44A21 21 0 0 0 14.25 4.3c-2.27 0-3.82 1.38-3.82 3.93v2.2H7.86v2.97h2.57V21h3.07Z'],
];

const Icon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
const icons = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z',
  mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.6 2 7.4 5.2L19.4 7H4.6ZM20 8.6l-7.43 5.2a1 1 0 0 1-1.14 0L4 8.6V17h16V8.6Z',
  pin: 'M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7Zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
};

export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-columns">
      <div className="footer-brand">
        <a className="footer-logo" href="/"><img src="/logo.svg" alt="WOW BookSwitch home" width="150" height="49" loading="lazy" /></a>
        <p>AI-validated and CPA-reviewed migrations between QuickBooks and Xero.</p>
        <ul className="footer-contact">
          <li><Icon d={icons.phone} /><a href="tel:+18662522604">+1 (866) 252-2604</a></li>
          <li><Icon d={icons.mail} /><a href="mailto:support@wowzer.tech">support@wowzer.tech</a></li>
          <li><Icon d={icons.pin} /><address>45 – 15898 27 Avenue,<br />Surrey, BC  V3Z 0T2<br />Canada</address></li>
        </ul>
      </div>
      {Object.entries(groups).map(([title, links]) => <nav key={title} aria-label={'Footer ' + title}><h3>{title}</h3>{links.map(([label, path]) => <a key={label} href={path}>{label}</a>)}</nav>)}
    </div>
    <div className="wrap footer-social-row">
      <div className="footer-social">
        {social.map(([name, href, d]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={'WOW BookSwitch on ' + name} title={name}><Icon d={d} /></a>)}
      </div>
      <span className="footer-credit">Crafted by <a href="https://metadesignsolutions.com/">MetaDesign Solutions</a></span>
    </div>
    <div className="wrap footer-legal"><p>© 2026 WOWzer Technologies Inc. All rights reserved. WOW BookSwitch is operated by WOWzer Technologies Inc. WOW BookSwitch is not affiliated with Intuit Inc. Intuit and QuickBooks are registered trademarks of Intuit Inc., used with permission. Xero is a trademark of Xero Limited.</p><a href="/sitemap">Sitemap</a></div>
  </footer>;
}
