import { Link } from 'react-router-dom'
import InView from '../components/InView'
import { wrap, Label, p } from '../components/Grid12'
import { guides } from '../data/guides'

export default function BlogIndex() {
  return (
    <div style={{ '--accent': 'var(--color-rose)' }}>
      <InView className="pt-[calc(6.5rem+2vw)] pb-[clamp(4.5rem,9vw,7rem)]">
        <div className={wrap}>
          <Label accent className="reveal">Guides &amp; insights</Label>
          <h1 className="m-0 mt-4 max-w-[16ch] font-display text-[clamp(2.5rem,5.2vw,4.3rem)] font-semibold leading-[1.01] tracking-[-.05em]">
            <span className="mask-line"><span>Practical web guides for Nigerian businesses.</span></span>
          </h1>
          <p className={`reveal ${p}`} style={{ '--d': '.1s' }}>
            Honest breakdowns of website costs, direct booking systems, WhatsApp ordering and local search visibility — written so you can make smart decisions before hiring anyone.
          </p>

          <div className="mt-[clamp(2.6rem,5vw,3.8rem)] border-t border-hairline">
            {guides.map((g, i) => (
              <Link
                key={g.slug}
                to={`/blog/${g.slug}`}
                className="reveal group grid gap-3 border-b border-hairline py-6 text-ink no-underline transition-colors hover:bg-panel/60 md:grid-cols-12 md:items-baseline md:gap-x-6 md:px-4"
                style={{ '--d': `${i * 0.05}s` }}
              >
                <span className="font-mono text-[11px] uppercase tracking-[.08em] text-dim md:col-span-2">
                  {g.category}
                </span>
                <div className="md:col-span-8">
                  <h2 className="m-0 font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-medium leading-[1.15] tracking-[-.03em] transition-colors group-hover:text-rose">
                    {g.title}
                  </h2>
                  <p className="m-0 mt-2 max-w-[62ch] text-[15px] leading-[1.55] text-dim">{g.excerpt}</p>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[.08em] text-dim md:col-span-2 md:text-right">
                  {g.readTime} <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </InView>
    </div>
  )
}
