'use client';

import { useState } from 'react';

// The live "Send us a message" form. With no form backend in this preview, sending opens
// a pre-filled email to support@wowzer.tech (the same approach as the quote form).
const topics = ['Book a demo', 'Pricing question', 'Migration question', 'Bulk / volume migration', 'Technical support', 'Partnership / reseller', 'Other'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = ['Name: ' + data.get('name'), 'Email: ' + data.get('email'), 'Phone: ' + (data.get('phone') || '—'), '', data.get('message')].join('\n');
    window.location.href = 'mailto:support@wowzer.tech?subject=' + encodeURIComponent(data.get('subject')) + '&body=' + encodeURIComponent(body);
    setSent(true);
  }
  return <form className="sp-form hp-rise" data-reveal onSubmit={submit} aria-label="Send us a message">
    <div className="sp-row">
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
    </div>
    <div className="sp-row">
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Subject<select name="subject" required defaultValue=""><option value="" disabled>Select a topic…</option>{topics.map(topic => <option key={topic}>{topic}</option>)}</select></label>
    </div>
    <label>Message<textarea name="message" required /></label>
    <button className="hp-btn hp-btn-primary" type="submit">Send message<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>
    {sent && <p className="sp-form-note" role="status">Your email app should open with the message ready to send. If it doesn’t, email support@wowzer.tech.</p>}
  </form>;
}
