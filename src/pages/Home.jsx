import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import InView from '../components/InView'
import StatusPill from '../components/StatusPill'
import SectionTitle from '../components/SectionTitle'
import Badge from '../components/Badge'
import CasesStack from '../components/CasesStack'
import CapabilityBlocks from '../components/CapabilityBlocks'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useInView } from '../hooks/useInView'
import { site, projects } from '../data/site'
import images from '../data/images.json'
import { useResume } from '../components/ResumeModal'
import { whatsappUrl, onWhatsAppClick, trackCta } from '../lib/whatsapp'

const ShowcaseCarouselCTA = lazy(() => import('../components/ShowcaseCarouselCTA'))

const gutter = 'px-[clamp(20px,4vw,56px)]'
const linkedin = site.socials.find((s) => s.label === 'LinkedIn')

export default function Home() {
  const desktop = useMediaQuery('(min-width: 768px)')

  return (
    <>
      <Hero />
      <Statement />
      <Cases />
      <CapabilityBlocks />
      {desktop && (
        <Suspense fallback={null}>
          <ShowcaseCarouselCTA />
        </Suspense>
      )}
    </>
  )
}

/* ─────────── Hero ─────────── */

function Claim({ className = '' }) {
  return (
    <span
      className={`block max-w-[14ch] text-balance font-display text-[clamp(30px,8.4vw,36px)] font-semibold leading-[1.02] tracking-[-.04em] md:text-[clamp(40px,3.9vw,76px)] md:leading-[1] md:tracking-[-.05em] ${className}`}
    >
      {site.hero.claim.map((line, i) => (
        <span key={i}>{line}{i < site.hero.claim.length - 1 ? ' ' : ''}</span>
      ))}
    </span>
  )
}

function Hero() {
  const desktop = useMediaQuery('(min-width: 768px)')
  const name = site.name.toLowerCase()
  const words = name.split(' ')
  let li = 0

  // Lanyard length and badge size scale with the window
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  // Phones: size each word of the name so it fills the width exactly, edge to edge
  const nameRef = useRef(null)
  const [fitSizes, setFitSizes] = useState(null)
  useEffect(() => {
    if (desktop) return
    const el = nameRef.current
    if (!el) return
    const measure = () => {
      const cs = getComputedStyle(el)
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const sizes = [...el.querySelectorAll('[data-word]')].map((w) => {
        const ls = w.querySelectorAll('.l')
        const width = ls[ls.length - 1].getBoundingClientRect().right - ls[0].getBoundingClientRect().left
        return (parseFloat(getComputedStyle(w).fontSize) * avail * 0.995) / width
      })
      if (sizes.every((x) => x > 0 && Number.isFinite(x))) setFitSizes(sizes)
    }
    let alive = true
    document.fonts.ready.then(() => alive && measure())
    window.addEventListener('resize', measure)
    return () => { alive = false; window.removeEventListener('resize', measure) }
  }, [desktop, name, vp.w])

  const strap = Math.round(Math.min(Math.max(vp.h * 0.15, 90), 170))
  const bw = Math.round(Math.min(Math.max(vp.w * 0.17, 250), 300))

  return (
    <section id="hero" aria-label="Introduction" className="relative isolate flex h-[100svh] min-h-[620px] flex-col overflow-hidden md:min-h-[680px]">
      {/* Desktop: badge hangs on a long lanyard from the top, right of centre */}
      {desktop && <Badge strap={strap} width={bw} className="absolute left-[72%] top-0 z-[6] -translate-x-1/2" />}

      {/* Claim, subhead, price line and the link down to the work */}
      {desktop && (
        <div className={`md:pt-[clamp(120px,19vh,190px)] ${gutter} md:px-[max(clamp(20px,4vw,56px),calc((100%_-_1420px)/2))]`}>
          <div className="settle md:max-w-[56%]" style={{ '--d': '.35s' }}>
            <h1 className="m-0">
              <Claim />
              {site.hero.subhead && (
                <span className="mt-4 block max-w-[46ch] font-sans text-[clamp(15px,1.25vw,18px)] font-medium leading-[1.45] tracking-normal text-dim">
                  {' '}{site.hero.subhead}
                </span>
              )}
            </h1>
            {site.hero.priceLine && (
            <p className="m-0 mt-[clamp(14px,2vh,20px)] text-[15px] font-medium leading-[1.45] text-ink">
              <Link
                to="/website-prices-nigeria"
                className="border-b border-ink/25 pb-0.5 text-ink no-underline transition-colors hover:border-rose hover:text-rose"
              >
                {site.hero.priceLine}
              </Link>
            </p>
          )}
          <div className="mt-[clamp(24px,3.6vh,36px)] flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              onClick={() => trackCta('start_project_click', { location: 'hero_desktop' })}
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
            >
              Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={whatsappUrl('general')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsAppClick('hero_desktop', 'general')}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-[15px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
            >
              <i aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />
              WhatsApp
            </a>
            <a
              href="#projects"
              className="group ml-1.5 inline-flex items-baseline gap-2 text-[15px] font-medium leading-none text-ink no-underline"
            >
              <span className="border-b border-ink/30 pb-1 transition-colors group-hover:border-ink">See work</span>
              <span aria-hidden="true" className="border-b border-ink/30 pb-1 transition-transform duration-300 ease-settle group-hover:translate-y-[3px]">↓</span>
            </a>
          </div>
          </div>
        </div>
      )}

      {/* Mobile top: short claim + keyword subhead + price line + dual CTAs */}
      {!desktop && (
      <div className={`settle pt-[84px] md:hidden ${gutter}`} style={{ '--d': '.3s' }}>
        <h1 className="m-0">
          <span className="block max-w-[24ch] font-display text-[clamp(19px,5.6vw,23px)] font-medium leading-[1.2] tracking-[-.025em]">
            {site.hero.claim.join(' ')}
          </span>
          {site.hero.subhead && (
            <span className="mt-2 block max-w-[34ch] font-sans text-[13.5px] font-normal leading-[1.45] tracking-normal text-dim">
              {' '}{site.hero.subhead}
            </span>
          )}
        </h1>
        {site.hero.priceLine && (
          <p className="m-0 mt-2 text-[13px] font-medium leading-[1.4] text-dim">
            <Link to="/website-prices-nigeria" className="border-b border-hairline pb-px text-ink no-underline">
              {site.hero.priceLine}
            </Link>
          </p>
        )}
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
          <Link
            to="/contact"
            onClick={() => trackCta('start_project_click', { location: 'hero_mobile' })}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
          >
            Start a project <span aria-hidden="true">→</span>
          </Link>
          <a
            href={whatsappUrl('general')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsAppClick('hero_mobile', 'general')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2.5 text-[13.5px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
          >
            <i aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-live" />
            WhatsApp
          </a>
        </div>
      </div>
      )}

      {/* Mobile: the card on its own, no lanyard */}
      {!desktop && (
        <div className={`relative -mb-8 flex min-h-0 flex-1 justify-center pt-2 ${gutter}`}>
          <Badge noStrap strap={0} width={262} scale={0.54} tilt={-4} className="relative z-[6]" />
        </div>
      )}

      <div className="hidden min-h-0 flex-1 md:block" aria-hidden="true" />

      <p
        ref={nameRef}
        aria-hidden="true"
        className={`wordmark relative z-[1] m-0 -mb-[.1em] select-none whitespace-nowrap text-left ${gutter} font-display font-extrabold leading-[.84] tracking-[-.055em] md:-mb-[.07em] md:px-0 md:text-center md:leading-[.8]`}
        style={{
          fontVariationSettings: "'opsz' 96",
          fontSize: desktop
            ? `min(19.5vw, ${Math.floor(215 / name.length)}vw)`
            : `min(38vw, ${Math.floor(146 / Math.max(...words.map((w) => w.length)))}vw)`,
        }}
      >
        {words.map((w, wi) => (
          <span key={wi} data-word={wi} className="block overflow-hidden tracking-[-.055em] md:inline" style={!desktop && fitSizes ? { fontSize: fitSizes[wi] } : undefined}>
            {[...w].map((ch) => (
              <span key={li} className="l" style={{ '--i': li++ }} aria-hidden="true">{ch}</span>
            ))}
            {wi < words.length - 1 && <span className="hidden md:inline"> </span>}
          </span>
        ))}
      </p>
    </section>
  )
}

/* ─────────── Statement: words light up as you scroll ─────────── */

function Statement() {
  const openResume = useResume()
  const desktop = useMediaQuery('(min-width: 768px)')
  const sectionRef = useRef(null)
  const stmtRef = useRef(null)
  const words = site.statement.split(' ')

  useEffect(() => {
    const words = [...(stmtRef.current?.querySelectorAll('.stmt-w') ?? [])]
    if (!words.length) return
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      let p
      if (desktop) {
        const r = sectionRef.current.getBoundingClientRect()
        p = (-r.top + vh * 0.25) / Math.max(r.height - vh * 0.6, 1)
      } else {
        const r = stmtRef.current.getBoundingClientRect()
        p = (vh * 0.85 - r.top) / (r.height + vh * 0.35)
      }
      p = Math.max(0, Math.min(1, p))
      const lit = p * words.length * 1.1
      words.forEach((w, i) => w.style.setProperty('--o', String(Math.max(0.14, Math.min(1, lit - i)))))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [desktop])

  return (
    <section ref={sectionRef} id="about" aria-label="About" className="relative border-t border-hairline md:h-[200vh]">
      <div className="py-24 md:sticky md:top-0 md:flex md:h-[100svh] md:items-center md:py-0">
        <div className={`mx-auto w-full max-w-[1352px] ${gutter}`}>
          <p
            ref={stmtRef}
            className="m-0 max-w-[1080px] text-balance font-display text-[clamp(24px,6.6vw,31px)] font-[450] leading-[1.14] tracking-[-.03em] md:text-[clamp(28px,3.3vw,50px)]"
            style={{ fontVariationSettings: "'opsz' 48" }}
          >
            {words.map((w, i) => (
              <span key={i} className="stmt-w">{w}{i < words.length - 1 ? ' ' : ''}</span>
            ))}
          </p>

          <InView as="div" className="reveal mt-[clamp(2rem,4vh,2.8rem)] flex items-center gap-3">
            {site.photo ? (
              <img src={images[site.photo]?.small || site.photo} alt={site.name} width="44" height="44" loading="lazy" className="h-11 w-11 rounded-[10px] object-cover" />
            ) : (
              <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-ink font-display text-sm font-bold text-white">{site.initials}</span>
            )}
            <span className="flex flex-col gap-1">
              <span className="text-[14.5px] font-semibold leading-tight">{site.name}</span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={site.resumeUrl}
                  onClick={openResume}
                  className="border-b border-hairline pb-px text-[13.5px] font-medium leading-tight text-dim no-underline transition-colors hover:border-ink hover:text-ink"
                >
                  Read my resume <span aria-hidden="true">↗</span>
                </a>
                {linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-hairline pb-px text-[13.5px] font-medium leading-tight text-dim no-underline transition-colors hover:border-ink hover:text-ink"
                  >
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                )}
              </span>
            </span>
          </InView>

        </div>
      </div>
    </section>
  )
}

/* ─────────── Selected work ─────────── */

function Cases() {
  return (
    <section id="projects" className={`relative scroll-mt-24 pb-[clamp(3rem,7vw,6rem)] pt-[clamp(4.5rem,9vw,6.5rem)] ${gutter}`}>
      <InView as="div" className="mx-auto mb-[clamp(1.8rem,4vw,2.8rem)] flex max-w-[1180px] flex-wrap items-end justify-between gap-6">
        <SectionTitle lines={['Selected', 'work']} count={String(projects.length).padStart(2, '0')} />
        <div className="reveal max-w-[300px] pb-[.6em]" style={{ '--d': '.25s' }}>
          <p className="m-0 text-base leading-[1.45] text-dim">
            {projects.length} projects across logistics, e-commerce, energy, fintech and a product studio.
          </p>
          <Link
            to="/projects"
            className="mt-3.5 inline-flex gap-[.4ch] rounded-full border border-hairline px-4 py-2.5 text-sm font-medium leading-none text-ink no-underline transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </InView>

      <CasesStack projects={projects} />

      {/* Verified delivery outcomes + direct CTA after case studies */}
      <InView as="div" className="mx-auto mt-[clamp(3rem,6vw,4.5rem)] max-w-[1180px] border-t border-hairline pt-[clamp(2rem,4vw,3rem)]">
        <div className="reveal grid gap-6 md:grid-cols-3 md:gap-8">
          {site.deliveryProof.map((item) => (
            <div key={item.source} className="border-l border-hairline pl-4">
              <p className="m-0 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-none tracking-[-.03em] text-ink">
                {item.metric}
              </p>
              <p className="m-0 mt-2 font-mono text-[10.5px] uppercase tracking-[.1em] text-dim">{item.source}</p>
              <p className="m-0 mt-2 text-[14.5px] leading-[1.5] text-dim">{item.detail}</p>
            </div>
          ))}
        </div>

        {site.testimonials?.length > 0 && (
          <div className="reveal mt-[clamp(2rem,4vw,3rem)] grid gap-6 border-t border-hairline pt-[clamp(1.8rem,3.5vw,2.6rem)] md:grid-cols-2" style={{ '--d': '.08s' }}>
            {site.testimonials.map((t) => (
              <figure key={t.name + t.company} className="m-0 rounded-2xl bg-well p-6">
                <blockquote className="m-0 text-[15.5px] leading-[1.6] text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[.08em] text-dim">
                  <strong className="font-semibold text-ink">{t.name}</strong>
                  {t.role || t.company ? ` · ${[t.role, t.company].filter(Boolean).join(', ')}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="reveal mt-[clamp(2rem,4vw,3rem)] flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-panel px-6 py-6 md:px-8 md:py-7" style={{ '--d': '.12s' }}>
          <div>
            <p className="m-0 font-display text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-tight tracking-[-.03em] text-ink">
              Have a website or web app to ship?
            </p>
            <p className="m-0 mt-1.5 text-[14.5px] text-dim">
              {site.hero.priceLine}. Reply within 24 hours with a clear plan and fixed quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/website-prices-nigeria"
              className="mr-1 border-b border-ink/25 pb-0.5 text-[14.5px] font-medium text-ink no-underline transition-colors hover:border-ink"
            >
              See pricing <span aria-hidden="true">→</span>
            </Link>
            <a
              href={whatsappUrl('general')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsAppClick('cases_cta', 'general')}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-[14.5px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
            >
              <i aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-live" />
              WhatsApp
            </a>
            <Link
              to="/contact"
              onClick={() => trackCta('start_project_click', { location: 'cases_cta' })}
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
            >
              Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Direct internal links to Tier-1 money & pricing pages */}
        <nav aria-label="Services and pricing" className="reveal mt-[clamp(2.2rem,4vw,3rem)] border-t border-hairline pt-6" style={{ '--d': '.16s' }}>
          <p className="m-0 mb-4 font-mono text-[10.5px] uppercase tracking-[.14em] text-dim">Services &amp; pricing</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-4">
            {[
              { label: 'Web design Lagos', to: '/web-design-lagos' },
              { label: 'Website prices Nigeria', to: '/website-prices-nigeria' },
              { label: 'Shortlet websites', to: '/shortlet-website-design-nigeria' },
              { label: 'Hotel websites', to: '/hotel-website-design-lagos' },
              { label: 'Event centre websites', to: '/event-centre-website-design-nigeria' },
              { label: 'WhatsApp ordering', to: '/whatsapp-ordering-website-nigeria' },
              { label: 'Business websites', to: '/business-website-design-nigeria' },
              { label: 'Booking websites', to: '/booking-website-lagos' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group inline-flex items-center justify-between gap-2 border-b border-hairline py-2 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink hover:text-rose"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-[12px] text-dim transition-transform group-hover:translate-x-0.5 group-hover:text-rose">→</span>
              </Link>
            ))}
          </div>
        </nav>
      </InView>
    </section>
  )
}
