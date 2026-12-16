import { RevealText } from '@/components/motion/reveal';

// "How we compare" from the live page, as a table with the WOW BookSwitch column highlighted.
const rows = [
  ['Price per file', '$0', '$1,500–$5,000', '$399'],
  ['Turnaround', 'Weeks (your time)', '2–4 weeks', '1–3 business days'],
  ['Accuracy guarantee', false, false, '95% or full refund'],
  ['AI validation', false, false, 'Yes, proprietary'],
  ['Human CPA review', false, 'Varies', 'Yes, standard'],
  ['Data jurisdiction', 'Unknown', 'Offshore risk', 'AWS in-country'],
  ['Free backup included', false, false, '6 months free'],
];

const Cell = ({ value, wow }) => value === false
  ? <td><span className="cmp-no" aria-label="No">✕</span><span className="cmp-no-text">None</span></td>
  : <td className={wow ? 'cmp-wow' : undefined}>{wow && <span className="cmp-yes" aria-hidden="true">✓</span>}{value}</td>;

export default function Compare() {
  return <section className="wrap section compare" id="compare">
    <div className="compare-head"><span className="eyebrow">WOW vs the alternatives</span><RevealText text="How we compare" /><p>Accounting firms choose WOW BookSwitch over DIY scripts and offshore manual entry when migrating client data.</p></div>
    <div className="compare-scroll" role="region" aria-label="Comparison table" tabIndex={0}>
      <table className="compare-table">
        <thead><tr><th scope="col"><span className="sr-only">Feature</span></th><th scope="col" className="cmp-wow-head"><img src="/logo.svg" alt="WOW BookSwitch" width="104" height="34" /></th><th scope="col">DIY / scripts</th><th scope="col">Manual offshore</th></tr></thead>
        <tbody>{rows.map(([label, diy, offshore, wow]) => <tr key={label}><th scope="row">{label}</th><Cell value={wow} wow /><Cell value={diy} /><Cell value={offshore} /></tr>)}</tbody>
      </table>
    </div>
  </section>;
}
