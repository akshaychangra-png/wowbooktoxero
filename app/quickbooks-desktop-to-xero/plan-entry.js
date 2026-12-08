'use client';

import CalendarIcon from './calendar-icon';
import { useEffect, useRef, useState } from 'react';
import { websiteDomain } from './plan/website';
import './plan/planner.css';

const planPath = '/quickbooks-desktop-to-xero/plan';

function SearchIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>;
}

export default function PlanEntry({ callUrl }) {
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const entry = useRef(null);
  const field = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!expanded) return;
    field.current?.focus();
    function dismiss(event) {
      if (!entry.current?.contains(event.target)) setExpanded(false);
    }
    function escape(event) {
      if (event.key !== 'Escape') return;
      setExpanded(false);
      requestAnimationFrame(() => trigger.current?.focus());
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [expanded]);

  function submit(event) {
    event.preventDefault();
    const domain = websiteDomain(input);
    if (!domain) { setError('Enter a company website such as example.com.'); return; }
    window.location.assign(planPath + '?' + new URLSearchParams({ website: domain }));
  }

  return <div className="gtm-inline-entry gtm-compact-entry" id="migration-plan-entry" ref={entry}>
    {!expanded && <div className="gtm-compact-actions">
      <button ref={trigger} className="hx-btn hx-btn-primary" type="button" aria-expanded={false} onClick={() => setExpanded(true)}><SearchIcon />Build my plan</button>
      <a className="hx-btn hx-btn-ghost" href={callUrl}><CalendarIcon />Book a strategy call</a>
    </div>}
    {expanded && <form onSubmit={submit}>
      <div className="gtm-search">
        <SearchIcon />
        <input ref={field} aria-label="Company website URL" aria-invalid={!!error} aria-describedby={error ? 'gtm-entry-error' : undefined} inputMode="url" autoComplete="url" placeholder="Company website URL" required value={input} onChange={event => { setInput(event.target.value); setError(''); }} />
        <button className="btn primary">Build my plan →</button>
      </div>
      {error && <p id="gtm-entry-error" role="alert">{error}</p>}
    </form>}
  </div>;
}
