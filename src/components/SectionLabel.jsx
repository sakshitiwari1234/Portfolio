export function SectionLabel({ number, label, className = '' }) {
  return (
    <div className={`section-label ${className}`.trim()}>
      <span className="section-label-num">{number}</span>
      <span className="section-label-rule" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
