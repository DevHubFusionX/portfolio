// Huge display title; each line slides up from a mask when its <InView> parent enters.
export default function SectionTitle({ lines, count, as: Tag = 'h2', className = '' }) {
  return (
    <Tag
      className={`m-0 font-display text-[clamp(52px,7.6vw,124px)] font-extrabold leading-[.9] tracking-[-.055em] md:whitespace-nowrap ${className}`}
      style={{ fontVariationSettings: "'opsz' 96" }}
    >
      {lines.map((line, i) => (
        <span key={i}>
          <span className="mask-line">
            <span style={{ '--d': `${i * 0.08}s` }}>{line}</span>
          </span>
          {i < lines.length - 1 ? ' ' : ''}
        </span>
      ))}
      {count && (
        <span className="ml-[.35em] mt-[.18em] inline-block align-top font-sans text-[clamp(13px,1.1vw,16px)] font-medium tracking-normal text-dim">
          ({count})
        </span>
      )}
    </Tag>
  )
}
