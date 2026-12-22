import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import InView from '../components/InView'
import StatusPill from '../components/StatusPill'
import SectionTitle from '../components/SectionTitle'
import Badge from '../components/Badge'
import CasesStack from '../components/CasesStack'
import WebsitesGrid from '../components/WebsitesGrid'
import CapabilityBlocks from '../components/CapabilityBlocks'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useInView } from '../hooks/useInView'
import { site, coreProjects, moreProjects } from '../data/site'
import images from '../data/images.json'
import { useResume } from '../components/ResumeModal'

const ShowcaseCarouselCTA = lazy(() => import('../components/ShowcaseCarouselCTA'))

const gutter = 'px-[clamp(20px,4vw,56px)]'

export default function Home() {
  const desktop = useMediaQuery('(min-width: 768px)')

  return (
    <>
      <Hero />
      <Statement />
      <Cases />
      <WebsitesGrid />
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
    <p
      className={`m-0 max-w-[14ch] text-balance font-display text-[clamp(30px,8.4vw,36px)] font-semibold leading-[1.02] tracking-[-.04em] md:text-[clamp(40px,3.9vw,76px)] md:leading-[1] md:tracking-[-.05em] ${className}`}
    >
      {site.hero.claim.map((line, i) => (
        <span key={i}>{line}{i < site.hero.claim.length - 1 ? ' ' : ''}</span>
      ))}
    </p>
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

      {/* Claim, proof links and the link down to the work */}
      <div className={`hidden md:block md:pt-[clamp(120px,19vh,190px)] ${gutter} md:px-[max(clamp(20px,4vw,56px),calc((100%_-_1420px)/2))]`}>
        <div className="settle md:max-w-[56%]" style={{ '--d': '.35s' }}>
          <Claim className="hidden md:block" />
          <nav aria-label="Highlights" className="mt-[26px] font-mono text-[11.5px] uppercase leading-[1.75] tracking-[.075em] text-dim md:mt-[clamp(28px,4vh,44px)] md:text-[13px] md:leading-[1.85]">
            {site.hero.proof.map((p) => (
              <Link key={p.label} to={`/projects/${p.project}`} className="group flex items-baseline gap-[.9ch] whitespace-nowrap text-inherit no-underline transition-colors hover:text-ink">
                {p.label}
                <i className="-translate-x-1 not-italic opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100">→</i>
              </Link>
            ))}
          </nav>
          {site.hero.stats && (
            <p className="m-0 mt-[clamp(14px,2vh,20px)] flex flex-wrap items-center gap-x-[1.1ch] text-[15px] leading-[1.4] text-dim">
              {site.hero.stats.map((s, i) => (
                <span key={s} className="inline-flex items-center gap-x-[1.1ch]">
                  {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/25" />}
                  <span className={i === 0 ? 'font-medium text-ink' : ''}>{s}</span>
                </span>
              ))}
            </p>
          )}
          <div className="mt-[clamp(26px,4vh,40px)] flex flex-wrap items-center gap-6">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
            >
              Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="#projects"
              className="group inline-flex items-baseline gap-2.5 text-[16px] font-medium leading-none text-ink no-underline"
            >
              <span className="border-b border-ink/30 pb-1 transition-colors group-hover:border-ink">See selected work</span>
              <span aria-hidden="true" className="border-b border-ink/30 pb-1 transition-transform duration-300 ease-settle group-hover:translate-y-[3px]">↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* Mobile top: short claim + CTA + right-aligned intro */}
      <div className={`settle pt-[84px] md:hidden ${gutter}`} style={{ '--d': '.3s' }}>
        <p className="m-0 max-w-[24ch] font-display text-[clamp(19px,5.6vw,23px)] font-medium leading-[1.2] tracking-[-.025em]">
          {site.hero.claim.join(' ')}
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
          >
            Start a project <span aria-hidden="true">→</span>
          </Link>
          <p className="m-0 max-w-[22ch] text-right text-[14px] leading-[1.4] text-dim">
            {site.hero.more}{' '}
            {site.hero.moreLink && (
              <Link to={`/projects/${site.hero.moreLink.project}`} className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                {site.hero.moreLink.label}
              </Link>
            )}
            .
          </p>
        </div>
      </div>

      {/* Mobile: the card on its own, no lanyard */}
      {!desktop && (
        <div className={`relative -mb-8 flex min-h-0 flex-1 justify-center pt-2 ${gutter}`}>
          <Badge noStrap strap={0} width={262} scale={0.54} tilt={-4} className="relative z-[6]" />
        </div>
      )}

      <div className="hidden min-h-0 flex-1 md:block" aria-hidden="true" />

      <h1
        ref={nameRef}
        aria-label={site.name}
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
      </h1>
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
              <a
                href={site.resumeUrl}
                onClick={openResume}
                className="self-start border-b border-hairline pb-px text-[13.5px] font-medium leading-tight text-dim no-underline transition-colors hover:border-ink hover:text-ink"
              >
                Read my resume <span aria-hidden="true">↗</span>
              </a>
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
        <SectionTitle lines={['Selected', 'work']} count={String(coreProjects.length).padStart(2, '0')} />
        <div className="reveal max-w-[300px] pb-[.6em]" style={{ '--d': '.25s' }}>
          <p className="m-0 text-base leading-[1.45] text-dim">
            Two core projects: a logistics platform with live freight rates and an online store that sells on WhatsApp.
          </p>
          <Link
            to="/projects"
            className="mt-3.5 inline-flex gap-[.4ch] rounded-full border border-hairline px-4 py-2.5 text-sm font-medium leading-none text-ink no-underline transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </InView>

      <CasesStack projects={coreProjects} />

      {/* The rest of the case studies, as a compact list */}
      {moreProjects.length > 0 && (
        <InView as="div" className="mx-auto mt-[clamp(3.5rem,8vw,6rem)] max-w-[1180px]">
          <div className="reveal flex items-baseline justify-between border-b border-ink pb-3">
            <h3 className="m-0 font-mono text-[11.5px] font-normal uppercase tracking-[.1em] text-ink">More work</h3>
            <span className="font-mono text-[.72rem] text-dim">({String(moreProjects.length).padStart(2, '0')})</span>
          </div>
          <ul className="m-0 list-none p-0">
            {moreProjects.map((pr, i) => (
              <li key={pr.slug} className="reveal border-b border-hairline" style={{ '--d': `${0.08 + i * 0.05}s` }}>
                <Link
                  to={`/projects/${pr.slug}`}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-[1.05rem] text-ink no-underline md:grid-cols-12 md:gap-x-6"
                >
                  <span className="font-display text-[clamp(1.2rem,1.7vw,1.5rem)] font-medium tracking-[-.03em] transition-colors group-hover:text-[var(--color-rose)] md:col-span-4">
                    {pr.company}
                  </span>
                  <span className="hidden text-[15px] text-dim md:col-span-5 md:block">{pr.title}</span>
                  <span className="whitespace-nowrap text-right font-mono text-[.72rem] text-dim md:col-span-3">
                    {pr.sector.split(' · ')[0]} <span aria-hidden="true" className="ml-1.5 inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </InView>
      )}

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

        <div className="reveal mt-[clamp(2rem,4vw,3rem)] flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-panel px-6 py-6 md:px-8 md:py-7" style={{ '--d': '.12s' }}>
          <div>
            <p className="m-0 font-display text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-tight tracking-[-.03em] text-ink">
              Have a product or website to ship?
            </p>
            <p className="m-0 mt-1.5 text-[14.5px] text-dim">
              Share your brief for a clear timeline, scope and fixed quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="border-b border-ink/25 pb-0.5 text-[14.5px] font-medium text-ink no-underline transition-colors hover:border-ink"
            >
              All projects <span aria-hidden="true">↗</span>
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
            >
              Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </InView>
    </section>
  )
}
