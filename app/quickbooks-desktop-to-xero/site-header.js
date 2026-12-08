'use client';

import { useEffect, useState } from 'react';
import { phone, quoteUrl } from './content';

// The live wowbookswitch.com header: gradient helpline strip, logo, centred site menu,
// "Get started" + "Get quote" + call button on desktop, and call + quote + menu on mobile.
const site = 'https://wowbookswitch.com';
const links = [
  { label: 'Services', href: site + '/services', more: true },
  { label: 'Solutions', href: site + '/solutions' },
  { label: 'Resources', href: site + '/resources', more: true },
  { label: 'About', href: site + '/about' },
];

const Phone = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>;
const Chevron = () => <svg className="lh-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = event => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return <div className={'lh' + (scrolled ? ' lh-scrolled' : '')}>
    <a className="lh-help" href={phone.href} aria-label="Call the Conversion Helpline toll-free at 1-866-252-2604">
      <Phone /><span>Conversion Helpline:</span><span className="lh-region">US &amp; Canada</span><strong>{phone.label}</strong><span className="lh-tag">Toll-free</span>
    </a>
    <header className="lh-bar">
      <div className="lh-inner">
        <a className="lh-logo" href={site + '/'}><img src="/logo.svg" alt="WOW BookSwitch" width="116" height="38" /></a>
        <nav className="lh-nav" aria-label="Main">{links.map(link => <a key={link.label} href={link.href}>{link.label}{link.more && <Chevron />}</a>)}</nav>
        <div className="lh-cta">
          <a className="lh-btn lh-btn-secondary lh-desk" href="https://app.wowbookswitch.com/" target="_blank" rel="noopener noreferrer">Get started</a>
          <a className="lh-btn lh-btn-primary" href={quoteUrl}>Get quote</a>
          <a className="lh-call" href={phone.href} aria-label={'Call ' + phone.label}><Phone /></a>
          <button className="lh-menu" type="button" aria-label="Menu" aria-expanded={open} aria-controls="lh-drawer" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        </div>
      </div>
      <div id="lh-drawer" className="lh-drawer" hidden={!open}>
        {links.map(link => <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        <a className="lh-btn lh-btn-secondary" href="https://app.wowbookswitch.com/" target="_blank" rel="noopener noreferrer">Get started</a>
      </div>
    </header>
  </div>;
}
