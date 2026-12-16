// Draws the phone's screen: a small migration app whose progress follows the scroll.
// The phone is decorative (aria-hidden); every word here also appears in the page's own text.

const steps = ['Extract & Parse Source Data', 'AI Validation & Mapping', 'Human CPA Review', 'Delivery of Balanced File'];
const font = (weight, size) => `${weight} ${size}px "Plus Jakarta Sans", system-ui, sans-serif`;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else { ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
}

function badge(ctx, x, y, r, fill, label) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = font(800, r * 0.9); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x, y + 1);
}

// progress: 0..1 migration progress. wash: 0..1 fades the whole screen to the next section's ice white.
export function drawScreen(ctx, W, H, { progress = 0, scroll = 0, wash = 0, screen = 'migrate', reveal = 1, check = 1, done = 1 } = {}) {
  if (screen === 'ledger') return drawLedger(ctx, W, H, { reveal, check, done });
  const s = W / 540;
  ctx.save();
  ctx.scale(s, s);
  const w = 540, h = H / s;
  const bg = ctx.createLinearGradient(0, 0, w * 0.4, h);
  bg.addColorStop(0, '#0d2160'); bg.addColorStop(0.55, '#0a1a4d'); bg.addColorStop(1, '#06143c');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * 0.5, 520, 20, w * 0.5, 520, 360);
  glow.addColorStop(0, 'rgba(19,181,234,.28)'); glow.addColorStop(1, 'rgba(19,181,234,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);

  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.fillStyle = '#fff'; ctx.font = font(700, 26); ctx.fillText('9:41', 52, 62);
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  rr(ctx, 430, 44, 44, 20, 6); ctx.fill();
  [0, 1, 2, 3].forEach(i => { rr(ctx, 380 + i * 9, 60 - (i + 1) * 4.5, 6, (i + 1) * 4.5, 2); ctx.fill(); });

  // As the phone zooms in, the app scrolls up under the sheet rising from the bottom.
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 84, w, h - 84); ctx.clip();
  ctx.translate(0, -scroll * 520);

  // App header
  const logo = ctx.createLinearGradient(44, 112, 96, 164);
  logo.addColorStop(0, '#2f6bff'); logo.addColorStop(1, '#0848dc');
  ctx.fillStyle = logo; rr(ctx, 44, 112, 52, 52, 15); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = font(800, 26); ctx.textAlign = 'center'; ctx.fillText('W', 70, 148);
  ctx.textAlign = 'left'; ctx.font = font(800, 28); ctx.fillText('WOW BookSwitch', 112, 148);

  // Route card
  ctx.fillStyle = 'rgba(255,255,255,.07)'; rr(ctx, 36, 196, w - 72, 118, 26); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.stroke();
  badge(ctx, 92, 255, 28, '#2ca01c', 'qb');
  badge(ctx, w - 92, 255, 28, '#13b5ea', 'x');
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = font(700, 19); ctx.fillStyle = 'rgba(255,255,255,.75)';
  ctx.fillText('QuickBooks', 130, 249); ctx.fillText('Desktop', 130, 273);
  ctx.textAlign = 'right'; ctx.fillText('Xero', w - 130, 262); ctx.textAlign = 'left';
  // moving packets between the two badges
  ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(222, 255); ctx.lineTo(w - 182, 255); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 3; i++) {
    const f = (progress * 3 + i / 3) % 1;
    ctx.fillStyle = `rgba(110,200,255,${Math.sin(f * Math.PI)})`;
    ctx.beginPath(); ctx.arc(222 + f * (w - 404), 255, 6, 0, Math.PI * 2); ctx.fill();
  }

  // Progress ring
  const cx = w / 2, cy = 530, r = 150;
  ctx.lineCap = 'round'; ctx.lineWidth = 24;
  ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  const ring = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ring.addColorStop(0, '#13b5ea'); ring.addColorStop(1, '#4f7dff');
  ctx.strokeStyle = ring;
  if (progress > 0.002) { ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress); ctx.stroke(); }
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = font(800, 92);
  ctx.fillText(Math.round(progress * 100) + '%', cx, cy + 22);
  ctx.font = font(600, 22); ctx.fillStyle = 'rgba(255,255,255,.62)';
  ctx.fillText(progress >= 0.999 ? 'Balanced' : 'AI-Validated', cx, cy + 66);

  // Four stages
  ctx.textAlign = 'left';
  steps.forEach((label, i) => {
    const y = 748 + i * 84;
    const done = progress >= (i + 1) / 4 - 0.001;
    const active = !done && progress >= i / 4;
    ctx.fillStyle = active ? 'rgba(79,125,255,.2)' : 'rgba(255,255,255,.05)';
    rr(ctx, 36, y, w - 72, 68, 20); ctx.fill();
    if (done) { ctx.fillStyle = i === 3 ? '#2ca01c' : '#2f6bff'; ctx.beginPath(); ctx.arc(76, y + 34, 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(68, y + 34); ctx.lineTo(74, y + 40); ctx.lineTo(85, y + 28); ctx.stroke(); }
    else { ctx.strokeStyle = active ? '#6f9bff' : 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(76, y + 34, 15, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = done || active ? '#fff' : 'rgba(255,255,255,.5)'; ctx.font = font(700, 21);
    ctx.fillText(label, 108, y + 41);
  });

  ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, 100, 1090, w - 200, 46, 23); ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = font(700, 18);
  ctx.fillText('1–3 Business Days Delivery', w / 2, 1120);

  ctx.restore();
  if (wash > 0) { ctx.fillStyle = `rgba(244,248,255,${Math.min(1, wash)})`; ctx.fillRect(0, 0, w, h); }
  ctx.restore();
}

// The accountant's view for "Built by accountants": a trial balance that ties out and a CPA sign-off.
// Account names and amounts are illustrative; the captions reuse wording from the page.
const rows = [
  ['Cash at bank', '48,210.55'], ['Accounts receivable', '23,904.10'], ['Inventory', '15,620.00'],
  ['Accounts payable', '(18,442.30)'], ['Sales revenue', '(162,380.00)'], ['Cost of goods sold', '71,930.42'],
  ['Payroll expenses', '37,777.23'], ['Rent', '12,000.00'],
];
const clamp01 = v => Math.min(1, Math.max(0, v));
const easeOutBack = t => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
// reveal: rows crash in one after another; check: their ticks pop one by one; done: total, banner and sign-off.
function drawLedger(ctx, W, H, { reveal = 1, check = 1, done = 1 } = {}) {
  const s = W / 540;
  ctx.save(); ctx.scale(s, s);
  const w = 540, h = H / s;
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#f6f9ff'); bg.addColorStop(1, '#e8f0ff');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.fillStyle = '#0b1a44'; ctx.font = font(700, 26); ctx.fillText('9:41', 52, 62);
  rr(ctx, 430, 44, 44, 20, 6); ctx.fill();
  [0, 1, 2, 3].forEach(i => { rr(ctx, 380 + i * 9, 60 - (i + 1) * 4.5, 6, (i + 1) * 4.5, 2); ctx.fill(); });

  ctx.font = font(700, 18); ctx.fillStyle = '#0848dc'; ctx.fillText('QuickBooks Desktop  →  Xero', 44, 140);
  ctx.font = font(800, 40); ctx.fillStyle = '#0b1a44'; ctx.fillText('Trial Balance', 44, 190);

  // Table
  ctx.fillStyle = '#fff'; rr(ctx, 28, 222, w - 56, 548, 26); ctx.fill();
  ctx.strokeStyle = '#dbe6f7'; ctx.lineWidth = 2; ctx.stroke();
  ctx.font = font(700, 15); ctx.fillStyle = '#6b7a99';
  ctx.fillText('ACCOUNT', 52, 262); ctx.textAlign = 'right'; ctx.fillText('BALANCE', w - 84, 262);
  const n = rows.length;
  rows.forEach(([name, amt], i) => {
    const y = 312 + i * 52;
    const rt = clamp01((reveal - i / (n + 2)) * (n + 2) / 3);
    if (rt <= 0) return;
    // Each row drops back into place from a larger, nearer copy ("crashes back" onto the screen).
    const k = 1 - Math.pow(1 - rt, 3);
    ctx.save();
    ctx.globalAlpha = k;
    ctx.translate(w / 2, y - 8); ctx.scale(1 + 0.45 * (1 - k), 1 + 0.45 * (1 - k)); ctx.translate(-w / 2, -(y - 8) - 26 * (1 - k));
    ctx.strokeStyle = '#eef3fb'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(48, y - 32); ctx.lineTo(w - 48, y - 32); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#0b1a44'; ctx.font = font(650, 19); ctx.fillText(name, 52, y);
    ctx.textAlign = 'right'; ctx.fillStyle = '#0b1a44'; ctx.font = font(650, 19); ctx.fillText(amt, w - 84, y);
    const ct = clamp01((check - i / n) * n);
    if (ct <= 0) {
      ctx.strokeStyle = '#c9d6ec'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w - 60, y - 6, 8, 0, Math.PI * 2); ctx.stroke();
    } else {
      const r = 9 * easeOutBack(clamp01(ct * 1.6));
      ctx.fillStyle = '#2ca01c'; ctx.beginPath(); ctx.arc(w - 60, y - 6, Math.max(0, r), 0, Math.PI * 2); ctx.fill();
      const d = clamp01((ct - 0.35) / 0.65);
      if (d > 0) {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(w - 64, y - 6);
        if (d < 0.4) ctx.lineTo(w - 64 + 3 * d / 0.4, y - 6 + 3 * d / 0.4);
        else { ctx.lineTo(w - 61, y - 3); ctx.lineTo(w - 61 + 5.5 * (d - 0.4) / 0.6, y - 3 - 6.5 * (d - 0.4) / 0.6); }
        ctx.stroke();
      }
    }
    ctx.restore();
  });
  ctx.save(); ctx.globalAlpha = clamp01(reveal * 3 - 2);
  ctx.strokeStyle = '#0b1a44'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(48, 728); ctx.lineTo(w - 48, 728); ctx.stroke();
  ctx.textAlign = 'left'; ctx.font = font(800, 19); ctx.fillStyle = '#0b1a44'; ctx.fillText('Difference', 52, 758);
  ctx.textAlign = 'right'; ctx.fillStyle = done > 0 ? '#1f7a1a' : '#9aa7c0'; ctx.fillText(done > 0 ? '0.00' : '…', w - 52, 758);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = done; ctx.translate(0, 40 * (1 - done));

  // Matched banner
  const g = ctx.createLinearGradient(28, 0, w - 28, 0);
  g.addColorStop(0, '#2ca01c'); g.addColorStop(1, '#1f7a1a');
  ctx.fillStyle = g; rr(ctx, 28, 796, w - 56, 84, 24); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(80, 838, 22, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(70, 838); ctx.lineTo(77, 845); ctx.lineTo(91, 830); ctx.stroke();
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = font(800, 21); ctx.fillText('Trial balance matched', 116, 832);
  ctx.font = font(600, 17); ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.fillText('to the penny', 116, 858);

  // CPA sign-off
  ctx.fillStyle = '#0b1a44'; rr(ctx, 28, 900, w - 56, 150, 26); ctx.fill();
  const av = ctx.createLinearGradient(52, 924, 112, 984);
  av.addColorStop(0, '#2f6bff'); av.addColorStop(1, '#13b5ea');
  ctx.fillStyle = av; ctx.beginPath(); ctx.arc(84, 956, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = font(800, 17); ctx.textAlign = 'center'; ctx.fillText('CPA', 84, 962);
  ctx.textAlign = 'left'; ctx.font = font(750, 19); ctx.fillText('Reviewed by a certified', 132, 948); ctx.fillText('accountant', 132, 972);
  ctx.fillStyle = 'rgba(19,181,234,.2)'; rr(ctx, 52, 998, 250, 34, 17); ctx.fill();
  ctx.fillStyle = '#9fe2ff'; ctx.font = font(700, 15); ctx.fillText('Audit-ready verification', 68, 1021);
  ctx.restore();
  ctx.restore();
}
