'use client';
import { Children, useState } from 'react';
import HomeMotion from '@/components/motion/home-motion';
import Link from 'next/link';
import { phone, callUrl } from '@/lib/site';
function MigrationMark({brand}) { return brand==='qb'?<span className="p-qb-mark"><img src="/quickbooks-brand.svg" alt="" width="777" height="205"/></span>:<img className="p-xero-mark" src="/xero-brand.svg" alt="" width="62" height="62"/>; }
function MigrationBrands(){ return <div className="p-migration-brands" aria-label="Migrations between QuickBooks and Xero"><span><MigrationMark brand="qb"/><strong>QuickBooks</strong></span><span className="p-migration-arrow" aria-hidden="true">⇄</span><span><MigrationMark brand="xero"/><strong>Xero</strong></span></div>; }
function Heading({children}) { let i=0; return <h1 className="p-headline">{Children.toArray(children).map((part,k)=>typeof part==='string'?<span key={k}>{part.split(' ').map((word,j)=><span className="p-word" key={j} style={{'--i':i++}}>{word}{' '}</span>)}</span>:part)}</h1>; }
function Icon({type='arrow'}) { const d={tag:'M3 3h9l10 10-9 9L3 12ZM8 8h.1',award:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-3 7 5-2 2 2 2-2 5 2-3-7M10 9l2 2 3-4',swap:'M2 7h19m-4-4 4 4-4 4M22 17H3m4-4-4 4 4 4',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l5 3',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.1',dashboard:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0Z',mail:'M2 5h20v14H2ZM2 5l10 8L22 5',chat:'M4 18a10 9 0 1 1 5 2l-6 2ZM8 11h.1m4 0h.1m4 0h.1',layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',cart:'M1 3h4l3 13h11l3-10H6M9 20h1m8 0h1',office:'M2 21h20M4 21V9h5m0 12V3h10v18M12 7h3m-3 4h3m-3 4h3',arrow:'M5 12h14m-6-6 6 6-6 6',phone:'M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z',calendar:'M7 3v4m10-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12H3V7a2 2 0 0 1 2-2Zm2 9h3m4 0h3',shield:'M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-4 9 3 3 5-6',box:'m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10',check:'m5 12 4 4L19 6'}[type]; return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>; }
function Help() { return <div data-reveal className="p-help"><span className="p-kicker">EXPERT GUIDANCE. FROM DAY ONE.</span><div className="hp-dots" aria-hidden="true"/><div className="welcome-art" aria-hidden="true"/><h2>A better move<br/>starts with a<br/><em>conversation.</em></h2><p>Let’s talk through your accounting software, your files and what a successful migration looks like for you.</p><a className="p-button p-meeting-button" href={callUrl} target="_blank" rel="noreferrer">Set up a meeting with us <Icon/></a><ul className="p-meeting-points"><li><Icon type="check"/> Understand your conversion options</li><li><Icon type="check"/> Discuss history, pricing and timelines</li><li><Icon type="check"/> Get help planning your next step</li></ul><a className="p-help-row" href={phone.href}><span className="p-icon"><Icon type="phone"/></span><span><strong>Conversion Helpline</strong><small>{phone.label}</small></span><Icon/></a></div>; }

function Inbox({ email, onEdit }) {
  return <>
    <div role="status" className="p-inbox">
      <span className="p-icon"><Icon type="mail"/></span>
      <Heading>Check your inbox!</Heading>
      <p className="p-intro">We’ve sent a secure login link to</p>
      <strong>{email}</strong>
    </div>
    <button type="button" className="p-change-email" onClick={onEdit}>Use a different email</button>
    <div className="p-choices"><a className="p-choice-primary" href={callUrl} target="_blank" rel="noreferrer"><span className="p-icon"><Icon type="calendar"/></span><span><span className="p-choice-label">TALK IT THROUGH</span><strong>Set up a meeting with us</strong><small>Discuss your migration and leave with a clear plan.</small></span><Icon/></a><a href={phone.href}><span className="p-icon"><Icon type="phone"/></span><span><strong>Call the Conversion Helpline</strong><small>{phone.label} · Get answers from our team.</small></span><Icon/></a></div>
  </>;
}

export default function Portal() {
  const [next, setNext] = useState(false);
  const [email, setEmail] = useState('');
  return <>
    <HomeMotion key={String(next)}/>
    <header className="p-header">
      <Link href="/portal" onClick={() => setNext(false)} aria-label="WOW BookSwitch portal home">
        <img src="/logo.svg" alt="WOW BookSwitch" width="172" height="57"/>
      </Link>
    </header>
    <main className="p-onboard"><section className="p-onboard-main" key={next ? "choices" : "email"}>{next?<Inbox email={email} onEdit={() => setNext(false)}/>:<><div className="p-step">WELCOME TO WOW BOOKSWITCH</div><MigrationBrands/><Heading>A fresh start<br/>for your books.</Heading><p className="p-intro">Move between QuickBooks and Xero with expert support. Enter your email for a secure sign-in link.</p><form className="p-email-form" onSubmit={e=>{e.preventDefault();setEmail(email.trim());setNext(true);}}><label htmlFor="portal-email">Your work email</label><div className="mail-field"><Icon type="mail"/><input id="portal-email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)} required/></div><button className="p-button" type="submit">Next <Icon/></button><p><Icon type="shield"/> No password needed. Use the link in your inbox to sign in.</p></form><div className="p-welcome-proof"><span><Icon type="chat"/><b>01</b> Tell us what you need</span><span><Icon type="layers"/><b>02</b> We take care of the move</span><span><Icon type="check"/><b>03</b> Review with confidence</span></div></>}</section><Help/></main>
  </>;
}
