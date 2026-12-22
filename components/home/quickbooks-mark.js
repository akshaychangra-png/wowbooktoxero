export default function QuickBooksMark({ edition, file }) {
  return (
    <span className="hp-edition" aria-hidden="true">
      <span className={file ? 'hp-file-qb' : 'hp-qb'}>
        <img src="/quickbooks-brand.svg" alt="" width="777" height="205" loading={file ? 'lazy' : undefined} />
      </span>
      <sub>{edition}</sub>
    </span>
  );
}
