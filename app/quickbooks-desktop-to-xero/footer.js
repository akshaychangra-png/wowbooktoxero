const live = 'https://wowbookswitch.com';
const groups = {
  Services: [
    ['QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero'],
    ['QuickBooks Desktop to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online'],
    ['Xero to QuickBooks Online', '/xero-to-quickbooks-online'],
    ['QuickBooks Online to Xero', '/quickbooks-online-to-xero'],
  ],
  Platform: [['Solutions', '/solutions'], ['How it works', '#process']],
  Resources: [['Blog', '/resources/blog'], ['News', '/resources/news']],
  Company: [['About', '/about'], ['Contact Us', '/contact'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']],
};

export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-columns">
      <div className="footer-brand">
        <a href={live}><img src="/logo.svg" alt="WOW BookSwitch" width="150" /></a>
        <p>AI-validated and CPA-reviewed migrations between QuickBooks and Xero.</p>
        <a href="tel:+18662522604">+1 (866) 252-2604</a>
        <a href="mailto:support@wowzer.tech">support@wowzer.tech</a>
        <address>45 – 15898 27 Avenue<br />Surrey, British Columbia V3Z 0T2, Canada</address>
        <div className="footer-social"><a href="https://www.linkedin.com/company/wowzer-technologies/">LinkedIn</a><a href="https://www.instagram.com/wowzertechnologies/">Instagram</a><a href="https://www.facebook.com/BestCloudAccounting/">Facebook</a></div>
      </div>
      {Object.entries(groups).map(([title, links]) => <nav key={title} aria-label={'Footer ' + title}><h3>{title}</h3>{links.map(([label, path]) => <a key={label} href={path.startsWith('#') || path === '/quickbooks-desktop-to-xero' ? path : live + path}>{label}</a>)}</nav>)}
    </div>
    <div className="wrap footer-legal"><p>© 2026 WOWzer Technologies Inc. All rights reserved. WOW BookSwitch is operated by WOWzer Technologies Inc. WOW BookSwitch is not affiliated with Intuit Inc. Intuit and QuickBooks are registered trademarks of Intuit Inc., used with permission. Xero is a trademark of Xero Limited.</p><a href={live + '/sitemap'}>Sitemap</a></div>
  </footer>;
}
