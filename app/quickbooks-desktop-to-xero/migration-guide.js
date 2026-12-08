import { RevealText } from './reveal';
const art = {
  checklist: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7',
  layers: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5M3 16l9 5 9-5',
  check: 'M4 12l5 5L20 6',
  shield: 'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6',
  coins: 'M3 8V5c0-3 12-3 12 0v3c0 3-12 3-12 0zm0 0v4c0 3 12 3 12 0V8m-12 4v4c0 3 12 3 12 0v-4m2-3c3 0 5 1 5 3v5c0 2-2 3-5 3',
  book: 'M12 5c-4-3-9-2-9-2v16s5-1 9 2c4-3 9-2 9-2V3s-5-1-9 2zm0 0v16',
};
function Icon({ path }) {
  return <svg className="guide-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
}
function CategoryArt({ index }) {
  return <div className={'guide-category-art guide-category-art-' + index} aria-hidden="true">
    {index === 0 ? <><i/><i/><i/></> : index === 1 ? <><b>Invoice</b><i/><i/><Icon path={art.check}/></> : <><i/><i/><i/><em/></>}
  </div>;
}
const groups = [
  { name: 'Master lists', icon: art.layers, items: ['Customers', 'Vendors', 'Chart of accounts', 'Items and products', 'Class lists and tracking', 'Sales tax codes'] },
  { name: 'Transactions and payments', icon: 'M3 8h17m-4-4 4 4-4 4M21 16H4m4-4-4 4 4 4', items: ['Invoices', 'Bills', 'Bill payments', 'Sales receipts', 'Credit memos', 'Estimates', 'Purchase orders', 'Transfers', 'Deposits', 'Multi-currency transactions', 'Journal entries', 'Inventory assemblies'] },
  { name: 'Reports and history', icon: 'M4 20h16 M6 16v-4 M12 16V8 M18 16V4', items: ['Historical data', 'Trial balance', 'Profit and loss', 'Balance sheet'] },
];

const stages = [
  { title: 'Before migration', image: 'checklist-cutout-before', items: ['Reconcile bank and credit card accounts up to the migration date.', 'Clear duplicate or obsolete contacts, and save your trial balance and balance sheet.', 'Lock the accounting period so no new entries are made during migration.'] },
  { title: 'During migration', image: 'checklist-cutout-during', items: ['Confirm your target organisation, QuickBooks region, Desktop version, fiscal year end, and history.', 'Upload your .QBW backup securely, or share a cloud link for files over 2 GB.', 'Provide admin credentials for extraction. They are encrypted and deleted once extraction is complete.'] },
  { title: 'After migration', image: 'checklist-cutout-after', items: ['Compare your core reports in Xero, reconnect bank feeds, and reconcile.', 'Set up payroll and recurring transactions.', 'Re-upload attachments and rebuild any custom reports you still need.'] },
];

export default function MigrationGuide() {
  return <><section className="wrap section migration-details" id="details">
    <div className="guide-heading"><div><span className="eyebrow">Migration details</span><RevealText text="See exactly what moves to Xero" /><p>A breakdown of your QuickBooks data, migration stages, and what to expect.</p></div><a className="btn outline" href="#migration-checklist"><Icon path={art.checklist}/> View the checklist ↓</a></div>
    <div className="guide-data">
      <div className="guide-data-intro"><span className="guide-total">{groups.reduce((sum, group) => sum + group.items.length, 0)}</span><h3>Supported data types</h3><div className="guide-route-art" aria-hidden="true"><span className="guide-qb-mark"><img src="/quickbooks-brand.svg" alt="" /></span><span>→</span><img className="guide-xero-mark" src="/xero-brand.svg" alt="" /></div></div>
      <div className="guide-data-grid mobile-swipe" role="region" aria-label="Supported data categories" tabIndex={0}>{groups.map((group,index) => <article key={group.name}>
        <Icon path={group.icon} />
        <div className="guide-category-heading"><h4>{group.name}</h4><strong>{group.items.length}</strong></div>
        <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
        <CategoryArt index={index} />
      </article>)}</div>
    </div>
  </section><section className="guide-dark"><div className="wrap">
    <div id="migration-checklist" className="guide-checklist">
      <RevealText as="h3" text="Your Migration Checklist" /><p className="guide-dark-intro">What to do before, during, and after your migration.</p>
      <div className="guide-stage-grid mobile-swipe" role="region" aria-label="Migration checklist stages" tabIndex={0}>{stages.map((stage,index) => <article key={stage.title}>
        <figure className={'checklist-device checklist-device-' + index}><img src={'/' + stage.image + '.webp'} alt="" width="640" height="420" loading="lazy" /><span className="checklist-screen">{index === 0 ? <span className="guide-qb-mark"><img src="/quickbooks-brand.svg" alt="QuickBooks" /></span> : index === 1 ? <span className="checklist-screen-progress">Migrating to Xero…<strong>72%</strong><i /></span> : <img src="/xero-brand.svg" alt="Xero" />}</span></figure>
        <div><span className="checklist-number">0{index + 1}</span><h4>{stage.title}</h4><ul>{stage.items.map(item => <li key={item}>{item}</li>)}</ul></div>
      </article>)}</div>
    </div>
    <div className="guide-links mobile-swipe" role="region" aria-label="Pricing, guarantee, and resources" tabIndex={0}>
      <article><span className="guide-link-badge"><Icon path={art.coins}/></span><div className="guide-link-content"><h3>Pricing and backup</h3><p>From $399 USD per file with AI validation, CPA review, and six months of WOW Backup. Includes the current year plus three prior years. Extra history is $100 per year per file, up to 10 years. Orders of 30 or more files get 15% off, and 100 or more files get a volume agreement.</p><a href="#estimate">Estimate your cost →</a></div></article>
      <article><span className="guide-link-badge"><Icon path={art.shield}/></span><div className="guide-link-content"><h3>Accuracy and data handling</h3><p>A 95% accuracy guarantee or a full refund, measured against your trial balance, balance sheet, and P&amp;L. Data is processed in AWS and encrypted in transit and at rest, and credentials are deleted after extraction.</p><a href="#guarantee">Watch the guarantee video →</a></div></article>
      <article><span className="guide-link-badge"><Icon path={art.book}/></span><div className="guide-link-content"><h3>Migration resources</h3><ul>
        <li><a href="https://wowbookswitch.com/resources/blog/quickbooks-desktop-to-xero-migration-checklist-2026">Desktop to Xero checklist</a></li>
        <li><a href="https://wowbookswitch.com/resources/blog/what-data-doesnt-transfer-when-you-migrate-quickbooks-desktop-to-xero">What doesn’t transfer</a></li>
        <li><a href="https://wowbookswitch.com/resources/blog/migrate-quickbooks-desktop-xero-without-losing-transactions">Guide to preserving transactions</a></li>
        <li><a href="https://wowbackupandrestore.com/">WOW Backup &amp; Restore</a></li>
      </ul></div></article>
    </div>
  </div></section></>;
}
