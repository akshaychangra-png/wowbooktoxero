'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { phone, portalUrl, quoteUrl } from '@/lib/site';

// The live wowbookswitch.com header: gradient helpline strip, logo, centred site menu,
// Mobile keeps Get quote in the header and Get started in the drawer.
const links = [
  { label: 'Services', href: '/services', more: true },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Resources', href: '/resources', more: true },
  { label: 'About', href: '/about' },
];

// The Services hover menu, as on the live site, but each conversion opens the page built here.
const conversions = [
  ['QuickBooks Desktop to Xero', 'Convert QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero', 'qb>xero'],
  ['QuickBooks Desktop to QuickBooks Online', 'Move to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online', 'qb>qb'],
  ['Xero to QuickBooks Online', 'Switch to QuickBooks Online', '/xero-to-quickbooks-online', 'xero>qb'],
  ['QuickBooks Online to Xero', 'Migrate to Xero securely', '/quickbooks-online-to-xero', 'qb>xero'],
];
// The Resources hover menu: the four cards of the live Resource Hub, each opening the page built here.
const resources = [
  ['Migration Blog', 'Guides, case studies and tutorials', '/resources/blog', 'book'],
  ['Company News', 'Product updates and announcements', '/resources/news', 'news'],
  ['Support & Contact', 'Quotes and technical support', '/contact', 'chat'],
  ['Migration Solutions', 'Compare WOW with the alternatives', '/solutions', 'compare'],
];
const menuIcons = {
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7',
  news: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5',
  chat: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.1a7.5 7.5 0 1 1 13.4-4.4ZM9 10h7m-7 3h4',
  compare: 'M12 3v18M5 7h4M5 11h4M15 7h4M15 11h4M5 15h4M15 15h4',
};
const menus = {
  Services: { title: 'Conversions', items: conversions,
    card: ['1–3 Business Days', 'AI-validated, CPA-reviewed migrations completed in 1–3 business days with a 95% accuracy guarantee.', 'Get quote', null, 'Flat $399 per file, includes 6 months of free backup'] },
  Resources: { title: 'Resource Hub', items: resources,
    card: ['Speak with a migration expert', 'Our team is standing by to answer your questions and help you map out your conversion.', 'Contact us', '/contact', 'We reply within a few hours'] },
};
// A conversion's route as brand marks: source → destination ('qb>xero').
const Mark = ({ brand }) => brand === 'qb'
  ? <span className="lh-qb"><img src="/quickbooks-brand.svg" alt="" width="777" height="205" /></span>
  : <img className="lh-xero" src="/xero-brand.svg" alt="" width="62" height="62" />;
const Route = ({ route }) => { const [a, b] = route.split('>'); return <span className="lh-route" aria-hidden="true"><Mark brand={a} /><svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></svg><Mark brand={b} /></span>; };

const Phone = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>;
const Chevron = () => <svg className="lh-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>;

export default function SiteHeader() {
  const menuButton = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef(0);
  const path = usePathname();
  const showMega = name => { clearTimeout(closeTimer.current); setMega(name); };
  const hideMega = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMega(false), 140); };
  useEffect(() => {
    if (!mega) return;
    const onKey = event => event.key === 'Escape' && setMega(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mega]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = event => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return <div className={'lh' + (scrolled ? ' lh-scrolled' : '')}>
    <a className="lh-help" href={phone.href} aria-label="Call the Conversion Helpline toll-free at 1-866-252-2604">
      <Phone /><span>Conversion Helpline:</span><span className="lh-region">US &amp; Canada</span><strong>{phone.label}</strong><span className="lh-tag">Toll-free</span>
    </a>
    <header className="lh-bar">
      <div className="lh-inner">
        <a className="lh-logo" href="/"><img src="/logo.svg" alt="WOW BookSwitch" width="116" height="38" /></a>
        <nav className="lh-nav" aria-label="Main">{links.map(link => menus[link.label]
          ? <a key={link.label} href={link.href} className={mega === link.label ? 'lh-nav-open' : undefined} aria-expanded={mega === link.label} aria-controls="lh-mega" onMouseEnter={() => showMega(link.label)} onMouseLeave={hideMega} onFocus={() => showMega(link.label)}>{link.label}<Chevron /></a>
          : <a key={link.label} href={link.href} onMouseEnter={() => setMega(false)}>{link.label}{link.more && <Chevron />}</a>)}</nav>
        <div className="lh-cta">
          <a className="lh-btn lh-btn-secondary lh-start" href={portalUrl}>Get started</a>
          <a className="lh-btn lh-btn-primary" href={quoteUrl}>Get quote</a>
          <a className="lh-call" href={phone.href} aria-label={'Call ' + phone.label}><Phone /></a>
          <button ref={menuButton} className="lh-menu" type="button" aria-label="Menu" aria-expanded={open} aria-controls="lh-drawer" onClick={() => setOpen(!open)}><span /><span /><span /></button>
        </div>
      </div>
      <div id="lh-mega" className="lh-mega" data-open={mega ? '1' : undefined} data-menu={mega || undefined} onMouseEnter={() => showMega(mega)} onMouseLeave={hideMega} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) hideMega(); }}>
        {Object.entries(menus).map(([name, menu]) => <div key={name} className="lh-mega-inner" hidden={mega !== name}>
          <div className="lh-mega-main">
            <p className="lh-mega-title">{menu.title}</p>
            <ul>{menu.items.map(([title, text, href, icon]) => <li key={href}><a href={href} aria-current={path === href ? 'page' : undefined} tabIndex={mega === name ? 0 : -1} onClick={() => setMega(false)}>{icon.includes('>') ? <Route route={icon} /> : <span className="lh-mega-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={menuIcons[icon]} /></svg></span>}<strong>{title}</strong><span>{text}</span></a></li>)}</ul>
          </div>
          <aside className="lh-mega-card">
            <p className="lh-mega-title">{menu.card[0]}</p>
            <p>{menu.card[1]}</p>
            <a href={menu.card[3] ?? quoteUrl} tabIndex={mega === name ? 0 : -1}>{menu.card[2]}</a>
            <small>{menu.card[4]}</small>
          </aside>
        </div>)}
      </div>
      <div id="lh-drawer" className="lh-drawer" hidden={!open}>
        <div className="lh-drawer-links">
          {open && links.map(({label, href}) => {
            const menu = menus[label];
            if (!menu) return <a key={label} href={href}>{label}</a>;
            return <details key={label} name="mobile-navigation" className="lh-group">
              <summary>{label}<Chevron /></summary>
              <div className="lh-drawer-sub">
                <a href={href} aria-current={path === href ? 'page' : undefined}>All {label.toLowerCase()}</a>
                {menu.items.map(([title, , url, icon]) => (
                  <a key={url} href={url} aria-current={path === url ? 'page' : undefined}>
                    {icon.includes('>') ? <>
                      <Route route={icon} />
                      <span className="lh-dr-text"><small>{title.split(' to ')[0]}</small><strong>to {title.split(' to ')[1]}</strong></span>
                    </> : title}
                  </a>
                ))}
              </div>
            </details>;
          })}
        </div>
        <a className="lh-btn lh-btn-primary lh-mobile-start" href={portalUrl} onClick={() => setOpen(false)}>Get started</a>
      </div>
    </header>
  </div>;
}
