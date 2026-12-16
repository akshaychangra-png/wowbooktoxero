import { RevealText } from '@/components/motion/reveal';
import { findPost } from '@/lib/posts';

// "Guides for this migration" and the WOW Backup & Restore band. Both sections and their wording are carried over
// from the live service pages (Dec 2026) so the cutover keeps the same headings, copy and internal links.
const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;

export function RouteGuides({ slugs = [] }) {
  const guides = slugs.map(findPost).filter(Boolean);
  if (!guides.length) return null;
  return <section className="wrap section route-guides" id="guides" aria-labelledby="guides-title">
    <div className="scope-head route-guides-head"><span className="eyebrow">Migration guides</span><RevealText id="guides-title" text="Guides for this migration" /><p>Step-by-step guides, checklists, and compliance requirements to ensure a seamless transition.</p></div>
    <ul className="route-guides-grid">{guides.map(post => <li key={post.slug}>
      <a href={'/resources/blog/' + post.slug}>
        <span className="route-guides-tag">{post.category}</span>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <span className="route-guides-foot"><span>{post.readMinutes} min read</span><b>Read guide<Arrow /></b></span>
      </a>
    </li>)}</ul>
    <p className="route-guides-more"><a href="/resources/blog">Explore more guides and articles<Arrow /></a></p>
  </section>;
}

export function BackupBand() {
  return <section className="wrap route-backup" aria-labelledby="backup-title">
    <div className="g-challenge route-backup-card">
      <span className="g-challenge-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 19.5 6v6c0 4.6-3.2 8-7.5 9.5C7.7 20 4.5 16.6 4.5 12V6zM8.5 12l2.5 2.5 4.5-5" /></svg></span>
      <div><h2 id="backup-title">Secure Your Data with WOW Backup &amp; Restore</h2><p>Automated daily backups and one-click restore to a brand-new Xero or QuickBooks Online organisation — attachments included, encrypted, and validated to the cent. From our sister service, WOW Backup &amp; Restore.</p></div>
      <a className="hx-btn hx-btn-primary" href="https://wowbackupandrestore.com/" target="_blank" rel="noopener noreferrer">Explore WOW Backup &amp; Restore<Arrow /></a>
    </div>
  </section>;
}
