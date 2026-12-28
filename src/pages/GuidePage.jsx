import { Link, useParams } from 'react-router-dom'
import InView from '../components/InView'
import { wrap, Label, Row, h2, p } from '../components/Grid12'
import { guides } from '../data/guides'
import NotFound from './NotFound'
import { whatsappUrl, onWhatsAppClick } from '../lib/whatsapp'

export default function GuidePage() {
  const { slug } = useParams()
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) return <NotFound />

  return (
    <article style={{ '--accent': 'var(--color-rose)' }}>
      <InView className="pt-[calc(6.5rem+2vw)]">
        <div className={wrap}>
          <Link to="/blog" className="font-mono text-xs uppercase tracking-[.1em] text-dim no-underline transition-colors hover:text-ink">
            ← all guides
          </Link>
          <Label accent className="reveal mt-8">{guide.category} · {guide.readTime}</Label>
          <h1 className="m-0 mt-4 max-w-[20ch] font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.04] tracking-[-.045em]">
            <span className="mask-line"><span>{guide.title}</span></span>
          </h1>
          <p className={`reveal ${p}`} style={{ '--d': '.1s' }}>{guide.excerpt}</p>
          <p className="reveal m-0 mt-4 font-mono text-[11px] uppercase tracking-[.08em] text-dim" style={{ '--d': '.14s' }}>
            By Franklin Anyanwu · Updated {guide.updated}
          </p>
        </div>
      </InView>

      <div className="pt-[clamp(2.5rem,5vw,4rem)] pb-[clamp(4.5rem,9vw,7rem)]">
        {guide.sections.map((sec, i) => (
          <InView key={sec.heading} className={i ? 'pt-[clamp(2.6rem,5vw,3.8rem)]' : ''}>
            <div className={wrap}>
              <Row label={sec.label || String(i + 1).padStart(2, '0')}>
                <h2 className={`reveal ${h2}`}>{sec.heading}</h2>
                {sec.paragraphs.map((para, k) => (
                  <p key={k} className={`reveal ${p}`} style={{ '--d': `${0.06 + k * 0.05}s` }}>{para}</p>
                ))}
                {sec.bullets && (
                  <ul className="reveal m-0 mt-5 list-none space-y-2.5 p-0 text-[15.5px] leading-[1.6] text-[#4b4b53]" style={{ '--d': '.12s' }}>
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Row>
            </div>
          </InView>
        ))}

        {guide.faqs?.length > 0 && (
          <InView className="pt-[clamp(3.2rem,6vw,4.5rem)]">
            <div className={wrap}>
              <Row label="FAQ">
                <h2 className={`reveal ${h2}`}>Quick answers</h2>
                <div className="mt-6 border-t border-hairline">
                  {guide.faqs.map((f) => (
                    <details key={f.q} className="group border-b border-hairline">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium leading-[1.35] [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-hairline text-lg leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                      </summary>
                      <p className="m-0 max-w-[62ch] pb-6 pr-12 text-base leading-[1.65] text-[#4b4b53]">{f.a}</p>
                    </details>
                  ))}
                </div>
              </Row>
            </div>
          </InView>
        )}

        <InView className="pt-[clamp(3.2rem,6vw,4.5rem)]">
          <div className={wrap}>
            <div className="reveal rounded-2xl bg-panel p-7 md:flex md:items-center md:justify-between md:gap-8 md:p-9">
              <div>
                <h2 className="m-0 font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-[1.1] tracking-[-.03em]">
                  {guide.ctaHeading || 'Need help building this?'}
                </h2>
                <p className="m-0 mt-2 max-w-[50ch] text-[15px] leading-[1.55] text-dim">
                  Message me on WhatsApp or explore the matching service page. I reply within 24 hours with a clear plan and fixed quote.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
                <a
                  href={whatsappUrl(guide.whatsappTopic || 'general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsAppClick('guide_cta', guide.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-live px-5 py-3 text-[14px] font-semibold leading-none text-white no-underline hover:bg-ink"
                >
                  WhatsApp me ↗
                </a>
                {guide.serviceLink && (
                  <Link
                    to={guide.serviceLink.to}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold leading-none text-white no-underline hover:bg-rose"
                  >
                    {guide.serviceLink.label} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </InView>
      </div>
    </article>
  )
}
