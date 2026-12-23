'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { callUrl, phone } from '@/lib/site';

const columns = ['Organization', 'Region', 'Year-end', 'Add-on selected', 'Conversion status'];
// Sample account for the local UI. Drafts never consume paid credits.
const available = 7;

const migrationTopics = [
  {
    title: "Accounting software",
    detail: "Which version of QuickBooks or Xero do you use, and which platform are you moving to?",
    icon: <span className="org-symbol" aria-hidden="true">
      <span className="hp-qb"><img src="/quickbooks-brand.svg" alt="" width="777" height="205"/></span>
      <svg viewBox="0 0 24 24"><path d="M3 8h18l-4-4M21 16H3l4 4"/></svg>
      <img src="/xero-brand.svg" alt="" width="32" height="32"/>
    </span>,
  },
  {
    title: "Files and history",
    detail: "How many organizations are you moving, and how many years of records do you need for each?",
    icon: <span className="org-symbol" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M10 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v2"/><circle cx="17" cy="17" r="5"/><path d="M17 14.5V17l1.6 1"/></svg>
    </span>,
  },
  {
    title: "Switch date",
    detail: "When would you like to switch? Are there any reporting deadlines to plan around?",
    icon: <span className="org-symbol" aria-hidden="true">
      <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/></svg>
    </span>,
  },
];

export default function Organizations() {
  const dialog = useRef(null);
  const [grid, setGrid] = useState(false);
  const [search, setSearch] = useState('');
  const [rows, setRows] = useState([]);
  const matches = rows.filter(row => row[0].toLowerCase().includes(search.trim().toLowerCase()));

  function addDraft(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setRows([...rows, [data.get('name').trim(), data.get('region').trim(), data.get('end'), 'None', 'Draft']]);
    setSearch('');
    form.reset();
    dialog.current.close();
  }

  return <div className="org-page">
    <header><div className="org-wrap">
      <Link href="/portal"><img src="/logo.svg" width="140" height="44" alt="WOW BookSwitch portal"/></Link>
      <div className="org-balance">Conversions Available <b>{available}</b>
        <Link href="/portal/checkout">Buy More</Link>
      </div>
      <details onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }} onKeyDown={event => {
        if (event.key === 'Escape') {
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary').focus();
        }
      }}>
        <summary><b aria-hidden="true">U</b>User<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
        <nav><Link href="/portal">Back to portal</Link><a href={callUrl}>Set up a meeting</a><a href={phone.href}>Conversion Helpline</a></nav>
      </details>
    </div></header>
    <main className="org-wrap">
      <div className="org-tools">
        <div><h1>Your Organizations</h1><p>Manage and audit your conversions</p></div>
        <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" aria-label="Search organizations" placeholder="Search…" value={search} onChange={e=>setSearch(e.target.value)}/>
        </label>
        <div className="org-toggle">
          {['Grid','List'].map((mode,i)=><button key={mode} aria-label={mode+' view'} aria-pressed={grid === !i} onClick={()=>setGrid(!i)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={i ? 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13':'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'}/></svg>
          </button>)}
        </div>
      </div>
      <button className="org-add" onClick={()=>dialog.current.showModal()}><span>＋</span> Add New Organization <b>{available} Conversions Available</b></button>
      <div className={'org-results'+(grid?' as-grid':'')}>
        <table aria-label="Your organizations">
          <thead><tr>{columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{matches.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j} data-label={columns[j]}>{cell}</td>)}</tr>)}</tbody>
        </table>
        {!matches.length && (search || grid) && <p role="status">{search?'No matching organizations':'No organizations yet'}</p>}
      </div>
      <div className="org-support"><a href={callUrl}>Set up a meeting</a><a href={phone.href}>Conversion Helpline · <span>{phone.label}</span></a></div>
      <section className="org-guide" aria-labelledby="guide-title">
        <h2 id="guide-title">Planning your migration?</h2>
        <p>These details help us plan your move during the meeting.</p>
        <ul>
          {migrationTopics.map(({title, detail, icon}) => (
            <li key={title}>
              {icon}
              <strong>{title}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
    <dialog ref={dialog} aria-labelledby="org-title"><form onSubmit={addDraft}>
      <h2 id="org-title">Add New Organization</h2>
      <p>Drafts stay on this page until you leave or refresh.</p>
      <label>Organization name<input required pattern=".*\S.*" name="name" maxLength={100}/></label>
      <label>Region<input required pattern=".*\S.*" name="region" maxLength={60}/></label>
      <label>Financial year-end<input required type="date" name="end"/></label>
      <div><button type="button" onClick={()=>dialog.current.close()}>Cancel</button><button>Save draft</button></div>
    </form></dialog>
  </div>;
}
