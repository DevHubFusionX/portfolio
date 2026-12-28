import { Link } from 'react-router-dom'
import InView from '../components/InView'
import { wrap, Label, Row, h2, p, Facts } from '../components/Grid12'
import { projects } from '../data/site'
import { imgProps } from '../lib/img'
import { whatsappUrl, onWhatsAppClick, trackCta } from '../lib/whatsapp'
import { useResume } from '../components/ResumeModal'

/**
 * Reusable editorial landing page template for SEO money pages, wave-2 commercial
 * pages, role/hiring pages, agency overflow, and service pages.
 */
export default function ServiceLandingPage({ page }) {
  const openResume = useResume()
  const proofProjects = (page.proofSlugs || [])
    .map((slug) => projects.find((x) => x.slug === slug))
    .filter(Boolean)

  return (
    <div style={{ '--accent': 'var(--color-rose)' }}>
      {/* Hero */}
      <InView className="pt-[calc(6.5rem+2vw)]">
        <div className={wrap}>
          <div className="md:grid md:grid-cols-12 md:items-end md:gap-x-8">
            <div className="md:col-span-8">
              <Label accent className="reveal">{page.eyebrow}</Label>
              <h1 className="m-0 mt-4 max-w-[17ch] font-display text-[clamp(2.4rem,5vw,4.3rem)] font-semibold leading-[1.01] tracking-[-.05em]">
                <span className="mask-line"><span>{page.h1}</span></span>
              </h1>
              <p className={`reveal ${p}`} style={{ '--d': '.1s' }}>{page.lead}</p>

              <div className="reveal mt-7 flex flex-wrap items-center gap-3" style={{ '--d': '.16s' }}>
                <a
                  href={whatsappUrl(page.whatsappTopic || 'general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsAppClick('landing_hero', page.path)}
                  className="inline-flex items-center gap-2 rounded-full bg-live px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-ink"
                >
                  <i aria-hidden="true" className="h-2 w-2 rounded-full bg-white" />
                  {page.ctaLabel || 'Chat on WhatsApp'}
                </a>
                <Link
                  to="/contact"
                  onClick={() => trackCta('start_project_click', { location: 'landing_hero', path: page.path })}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
                >
                  Start a project <span aria-hidden="true">→</span>
                </Link>
                {page.showResume && (
                  <button
                    type="button"
                    onClick={openResume}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-[14.5px] font-medium leading-none text-ink transition-colors hover:border-ink"
                  >
                    View resume
                  </button>
                )}
              </div>
              {page.showRoleLinks && (
                <div className="reveal mt-4 flex flex-wrap items-center gap-5 text-[14px]" style={{ '--d': '.2s' }}>
                  <a href="https://www.linkedin.com/in/anyanwu-franklin-07b1bb272" target="_blank" rel="noopener noreferrer" className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">LinkedIn ↗</a>
                  <a href="https://github.com/DevHubFusionX" target="_blank" rel="noopener noreferrer" className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">GitHub ↗</a>
                  <a href="/resume.pdf" download="Franklin-Anyanwu-Resume.pdf" className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">Download PDF ↓</a>
                </div>
              )}
            </div>

            {page.priceBadge && (
              <div className="reveal mt-8 rounded-[20px] border border-black/[.07] bg-white p-1.5 shadow-[0_20px_50px_-36px_rgba(23,18,15,.2)] md:col-span-4 md:mt-0" style={{ '--d': '.18s' }}>
                <div className="rounded-[14px] bg-ink p-6 text-paper md:p-7">
                  <p className="m-0 font-mono text-[10.5px] uppercase tracking-[.1em] text-white/55">{page.priceLabel || 'Starting price'}</p>
                  <p className="m-0 mt-2 font-display text-[clamp(1.9rem,2.8vw,2.45rem)] font-semibold leading-none tracking-[-.045em] tabular-nums text-paper">
                    {page.priceBadge}
                  </p>
                  <p className="m-0 mt-2.5 text-[14px] leading-[1.5] text-white/72">{page.priceNote}</p>
                  <Link to="/website-prices-nigeria" className="mt-5 inline-block border-b border-white/30 pb-0.5 text-[13.5px] font-medium text-paper no-underline transition-colors hover:border-paper">
                    See full pricing →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {page.facts && <Facts items={page.facts} className="reveal mt-[clamp(2.4rem,4.5vw,3.4rem)]" />}
        </div>
      </InView>

      {/* Pain points */}
      <InView className="pt-[clamp(4rem,8vw,6rem)]">
        <div className={wrap}>
          <Row label="The problem">
            <h2 className={`reveal ${h2}`}>{page.painHeading}</h2>
            <p className={`reveal ${p}`} style={{ '--d': '.08s' }}>{page.painIntro}</p>
            <ul className="reveal m-0 mt-7 grid list-none gap-4 p-0 sm:grid-cols-2" style={{ '--d': '.12s' }}>
              {page.pains.map((item, i) => (
                <li
                  key={item}
                  className="rounded-[20px] border border-black/[.07] bg-white p-1.5"
                >
                  <div className={`h-full rounded-[14px] p-5 text-[15px] leading-[1.55] ${i === 0 ? 'bg-ink text-white/88' : 'bg-panel text-[#4b4b53]'}`}>
                    <span className={`mb-2.5 block font-mono text-[11px] font-medium uppercase tracking-[.08em] ${i === 0 ? 'text-rose' : 'text-dim'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </div>
                </li>
              ))}
            </ul>
          </Row>
        </div>
      </InView>

      {/* Offer / deliverables */}
      <InView className="pt-[clamp(4rem,8vw,6rem)]">
        <div className={wrap}>
          <Row label="What you get">
            <h2 className={`reveal ${h2}`}>{page.offerHeading}</h2>
            <ul className="reveal m-0 mt-7 list-none border-t border-ink p-0" style={{ '--d': '.08s' }}>
              {page.offers.map((item, i) => (
                <li key={item.title} className="group grid gap-2 border-b border-hairline px-2 py-5 transition-colors hover:bg-panel sm:grid-cols-[3rem_minmax(0,15rem)_1fr] sm:items-baseline sm:gap-6 sm:px-3">
                  <span className="font-mono text-[11.5px] font-medium text-rose">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="m-0 font-display text-[1.2rem] font-medium tracking-[-.025em] text-ink transition-colors group-hover:text-rose">{item.title}</h3>
                  <p className="m-0 text-[15px] leading-[1.55] text-[#4b4b53]">{item.text}</p>
                </li>
              ))}
            </ul>
          </Row>
        </div>
      </InView>

      {/* Case study proof */}
      {proofProjects.length > 0 && (
        <InView className="pt-[clamp(4rem,8vw,6rem)]">
          <div className={wrap}>
            <Row label="Proof">
              <h2 className={`reveal ${h2}`}>Recent web products built the same way</h2>
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {proofProjects.map((pr, i) => (
                  <Link
                    key={pr.slug}
                    to={`/projects/${pr.slug}`}
                    className="reveal group block overflow-hidden rounded-2xl border border-hairline bg-panel text-ink no-underline transition-colors hover:border-ink"
                    style={{ '--d': `${i * 0.08}s` }}
                  >
                    <div className="aspect-[16/10] overflow-hidden p-5" style={{ background: pr.base }}>
                      <img
                        {...imgProps(pr.image, '(min-width: 768px) 40vw, 100vw')}
                        alt={`${pr.company} website preview`}
                        loading="lazy"
                        className="h-full w-full rounded-lg object-cover object-top shadow-xl transition-transform duration-700 ease-settle group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <p className="m-0 font-mono text-[11px] uppercase tracking-[.08em] text-dim">{pr.sector}</p>
                      <h3 className="m-0 mt-1.5 font-display text-[1.35rem] font-semibold tracking-[-.03em]">{pr.company}</h3>
                      <p className="m-0 mt-2 text-[14.5px] leading-[1.5] text-[#4b4b53]">{pr.outcome || pr.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </Row>
          </div>
        </InView>
      )}

      {/* FAQ */}
      {page.faqs?.length > 0 && (
        <InView className="pt-[clamp(4rem,8vw,6rem)]">
          <div className={wrap}>
            <Row label="Questions">
              <h2 className={`reveal ${h2}`}>Frequently asked questions</h2>
              <div className="mt-7 border-t border-hairline">
                {page.faqs.map((f, i) => (
                  <details key={f.q} className="reveal group border-b border-hairline" style={{ '--d': `${i * 0.04}s` }}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium leading-[1.35] tracking-[-.015em] [&::-webkit-details-marker]:hidden">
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

      {/* Internal links & bottom CTA */}
      <InView className="pb-[clamp(4.5rem,9vw,7rem)] pt-[clamp(4rem,8vw,6rem)]">
        <div className={wrap}>
          <div className="reveal rounded-2xl bg-panel p-7 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
            <div>
              <h2 className="m-0 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.1] tracking-[-.03em]">
                Ready to discuss your project?
              </h2>
              <p className="m-0 mt-2 max-w-[50ch] text-[15px] leading-[1.55] text-dim">
                Message me on WhatsApp or send a short brief. I reply within 24 hours with a clear plan, timeline and fixed quote.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
              <a
                href={whatsappUrl(page.whatsappTopic || 'general')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onWhatsAppClick('landing_bottom', page.path)}
                className="inline-flex items-center gap-2 rounded-full bg-live px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-ink"
              >
                WhatsApp me ↗
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
              >
                Start a project →
              </Link>
            </div>
          </div>

          {page.related?.length > 0 && (
            <div className="reveal mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px]">
              <span className="font-mono text-[11px] uppercase tracking-[.08em] text-dim">Related:</span>
              {page.related.map((rel) => (
                <Link key={rel.to} to={rel.to} className="border-b border-ink/20 pb-0.5 font-medium text-ink no-underline transition-colors hover:border-ink">
                  {rel.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </InView>
    </div>
  )
}
