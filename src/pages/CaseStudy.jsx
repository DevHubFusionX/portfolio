import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import InView from '../components/InView'
import ProjectVisual from '../components/ProjectVisual'
import { imgProps } from '../lib/img'
import { wrap, Label, Row, h2, p, Facts } from '../components/Grid12'
import NotFound from './NotFound'
import { projects } from '../data/site'

export default function CaseStudy() {
  const { slug } = useParams()
  const idx = projects.findIndex((x) => x.slug === slug)
  if (idx === -1) return <NotFound />
  const proj = projects[idx]
  const next = projects[(idx + 1) % projects.length]
  const live = /now|live/i.test(proj.status)

  return (
    <article style={{ '--accent': proj.accent }}>
      {/* Hero */}
      <InView className="pt-[calc(7rem+3vw)]">
        <div className={wrap}>
          <Link to="/projects" className="font-mono text-xs uppercase tracking-[.1em] text-dim no-underline transition-colors hover:text-ink">
            ← all projects
          </Link>
          <Label accent className="reveal mt-10">{proj.sector}</Label>
          <h1 className="m-0 mt-[1.4rem] font-display text-[clamp(3.8rem,10.5vw,8.6rem)] font-semibold leading-[.9] tracking-[-.065em]">
            <span className="mask-line"><span>{proj.company}</span></span>
          </h1>
          <div className="reveal mt-[1.1rem] flex flex-wrap items-center gap-y-2 text-[15px] leading-[1.4]" style={{ '--d': '.1s' }}>
            <span>{proj.role}</span>
            <span className="ml-[.9rem] inline-flex items-center gap-2 border-l border-hairline pl-[.9rem] text-[var(--accent)] before:h-[7px] before:w-[7px] before:rounded-full before:bg-current">
              {proj.status}
            </span>
            <span className="ml-[.9rem] border-l border-hairline pl-[.9rem] font-mono text-[.76rem] text-dim">{proj.years}</span>
          </div>
          <p className="reveal m-0 mt-8 max-w-[56ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.55]" style={{ '--d': '.15s' }}>
            {proj.summary}
          </p>
          {proj.href && (
            <a
              href={proj.href}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group mt-7 inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-[13px] text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-[var(--accent)]"
              style={{ '--d': '.18s' }}
            >
              {proj.isPreview ? 'View live preview' : 'Visit the live site'}
              <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          )}

          <Facts items={proj.meta} className="reveal mt-[clamp(2.6rem,5vw,3.6rem)]" />

          <dl className="reveal m-0 mt-10 grid grid-cols-2 gap-6 md:flex md:gap-14" style={{ '--d': '.2s' }}>
            {proj.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-none tracking-[-.045em]">{s.value}</dt>
                <dd className="m-0 mt-2 font-mono text-[.68rem] uppercase tracking-[.06em] text-dim">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Big screenshot in a dark rounded frame */}
        <div className="reveal mx-auto mt-[clamp(1.8rem,4vw,2.8rem)] w-full max-w-[1400px] px-[clamp(.75rem,2vw,1.5rem)]" style={{ '--d': '.25s' }}>
          <div className="group">
            <ProjectVisual project={proj} priority className="aspect-[4/3] rounded-[clamp(1.3rem,2.4vw,2rem)] md:aspect-[16/9]" />
          </div>
        </div>
      </InView>

      {/* Parts → sections */}
      <div className="pb-[clamp(4rem,9vw,7rem)]">
        {proj.parts.map((part, pi) => (
          <div key={part.heading} id={`part-${pi}`} className="scroll-mt-24">
            <InView className="pt-[clamp(5rem,10vw,8rem)]">
              <div className={wrap}>
                <div className="border-t border-ink pt-4 md:grid md:grid-cols-12 md:gap-x-6 md:pt-[1.4rem]">
                  <Label className="reveal !text-ink md:col-span-3">{part.label}</Label>
                  <h2 className="m-0 font-display text-[clamp(1.6rem,4vw,2.2rem)] font-medium leading-[1.05] tracking-[-.045em] md:col-span-9 md:col-start-4 md:max-w-[16ch] md:text-[clamp(2.5rem,5.6vw,4.6rem)] md:leading-[.98] md:tracking-[-.055em]">
                    <span className="mask-line"><span>{part.heading}</span></span>
                  </h2>
                </div>
              </div>
            </InView>

            {part.sections.map((s, si) => (
              <InView key={s.heading} className={si ? 'pt-[clamp(4rem,8vw,6.2rem)]' : 'pt-[clamp(3.4rem,7vw,5rem)]'}>
                <div className={wrap}>
                  <Row label={s.label}>
                    <h3 className={`reveal ${h2}`}>{s.heading}</h3>
                    {s.paragraphs.map((para, k) => (
                      <p key={k} className={`reveal ${p}`} style={{ '--d': `${0.08 + k * 0.06}s` }}>{para}</p>
                    ))}
                  </Row>
                  {s.image && (
                    <div className="reveal mt-[clamp(1.8rem,4vw,2.8rem)] overflow-hidden rounded-[clamp(1.3rem,2.4vw,2rem)] p-[clamp(1.6rem,4.4vw,4rem)]" style={{ background: proj.base }}>
                      <img {...imgProps(s.image, '(min-width: 1024px) 70vw, 100vw')} alt={s.imageAlt ?? ''} loading="lazy" className="block h-auto w-full rounded-[clamp(.6rem,1.2vw,1rem)] shadow-[0_40px_90px_-40px_rgba(0,0,0,.8)]" />
                    </div>
                  )}
                </div>
              </InView>
            ))}
          </div>
        ))}
      </div>

      <PartTabs parts={proj.parts} />

      {/* Next project */}
      {next.slug !== proj.slug && (
        <InView className="border-t border-hairline">
          <Link to={`/projects/${next.slug}`} className={`${wrap} group flex flex-wrap items-end justify-between gap-6 py-[clamp(3rem,7vw,5rem)] text-ink no-underline`}>
            <div>
              <Label>Next project</Label>
              <p className="m-0 mt-3 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[.95] tracking-[-.055em] transition-colors group-hover:text-rose">
                <span className="mask-line"><span>{next.company}</span></span>
              </p>
            </div>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-hairline text-xl transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">→</span>
          </Link>
        </InView>
      )}
    </article>
  )
}

/** Floating capsule at the bottom that jumps between parts (appears after the hero). */
function PartTabs({ parts }) {
  const [show, setShow] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const footer = document.getElementById('contact')
      const nearEnd = footer && footer.getBoundingClientRect().top < window.innerHeight
      setShow(window.scrollY > window.innerHeight * 0.9 && !nearEnd)
      let a = 0
      parts.forEach((_, i) => {
        const el = document.getElementById(`part-${i}`)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) a = i
      })
      setActive(a)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [parts])

  if (parts.length < 2) return null
  return (
    <nav
      aria-label="Sections"
      className={`fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full border border-hairline bg-white/90 p-1.5 shadow-[0_10px_30px_-12px_rgba(24,24,27,.3)] backdrop-blur-md transition-[opacity,transform] duration-300 ${
        show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {parts.map((part, i) => (
        <a
          key={part.heading}
          href={`#part-${i}`}
          className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium leading-none no-underline transition-colors ${
            i === active ? 'bg-ink text-white' : 'text-ink hover:bg-well'
          }`}
        >
          {part.label}
        </a>
      ))}
    </nav>
  )
}
