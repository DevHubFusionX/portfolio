// Shared editorial layout used on About and case study pages:
// a 12-column grid with a small label in columns 1–3 and content from column 4.

export const wrap = 'mx-auto w-full max-w-[1352px] px-[clamp(20px,4vw,56px)]'

export function Label({ children, accent = false, className = '' }) {
  return (
    <p
      className={`m-0 mb-4 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] md:mb-0 ${
        accent ? 'text-[var(--accent,var(--color-rose))]' : 'text-dim'
      } ${className}`}
    >
      {children}
    </p>
  )
}

export function Row({ label, accent = true, children, className = '', id }) {
  return (
    <div id={id} className={`md:grid md:grid-cols-12 md:gap-x-6 ${className}`}>
      <div className="md:col-span-3">{label && <Label accent={accent} className="reveal md:pt-2">{label}</Label>}</div>
      <div className="md:col-span-9 md:col-start-4">{children}</div>
    </div>
  )
}

export const h2 =
  'm-0 max-w-[24ch] text-balance font-display text-[clamp(1.5rem,2.3vw,2.05rem)] font-medium leading-[1.12] tracking-[-.035em] md:max-w-[20ch] md:text-[clamp(2rem,3.8vw,3.1rem)] md:leading-[1.04] md:tracking-[-.045em]'

export const p = 'm-0 mt-4 max-w-[60ch] text-[1.03rem] leading-[1.62] text-dim md:mt-[1.3rem] md:text-[clamp(1.05rem,1.35vw,1.16rem)]'

export function Facts({ items, className = '' }) {
  return (
    <dl className={`m-0 grid grid-cols-2 border-y border-hairline md:grid-cols-4 ${className}`}>
      {items.map((f, i) => (
        <div
          key={f.label}
          className={`m-0 py-4 pr-5 md:py-5 ${i % 2 ? 'border-l border-hairline pl-5' : ''} ${i > 1 ? 'border-t border-hairline md:border-t-0' : ''} ${
            i === 2 ? 'md:border-l md:pl-5' : ''
          }`}
        >
          <dt className="font-mono text-[.68rem] uppercase tracking-[.08em] text-dim">{f.label}</dt>
          <dd className="m-0 mt-[.55rem] text-[15.5px] font-medium leading-[1.4]">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}
