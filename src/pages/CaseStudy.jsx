import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import InView from '../components/InView'
import ProjectVisual from '../components/ProjectVisual'
import { imgProps } from '../lib/img'
import { wrap, Label, Row, h2, p, Facts } from '../components/Grid12'
import NotFound from './NotFound'
import { projects } from '../data/site'
import { whatsappUrl, onWhatsAppClick } from '../lib/whatsapp'

export default function CaseStudy() {
  const { slug } = useParams()
  const idx = projects.findIndex((x) => x.slug === slug)
  if (idx === -1) return <NotFound />
  const proj = projects[idx]
  const next = projects[(idx + 1) % projects.length]

  return (
    <article style={{ '--accent': proj.accent }}>
      {/* Split hero: copy + live link on left, framed screenshot on right above the fold */}
      <InView className="pt-[calc(6rem+2vw)]">
        <div className={wrap}>
          <Link to="/projects" className="font-mono text-xs uppercase tracking-[.1em] text-dim no-underline transition-colors hover:text-ink">
            ← all projects
          </Link>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-12 md:gap-x-8">
            <div className="md:col-span-6">
              <Label accent className="reveal">{proj.sector}</Label>
              <h1 className="m-0 mt-3 font-display text-[clamp(2.8rem,6.2vw,5.2rem)] font-semibold leading-[.94] tracking-[-.055em]">
                <span className="mask-line"><span>{proj.company}</span></span>
              </h1>
              <div className="reveal mt-4 flex flex-wrap items-center gap-y-2 text-[14.5px] leading-[1.4]" style={{ '--d': '.08s' }}>
                <span className="font-medium text-ink">{proj.role}</span>
                <span className="ml-[.9rem] inline-flex items-center gap-2 border-l border-hairline pl-[.9rem] text-[var(--accent)] before:h-[7px] before:w-[7px] before:rounded-full before:bg-current">
                  {proj.status}
                </span>
                <span className="ml-[.9rem] border-l border-hairline pl-[.9rem] font-mono text-[.74rem] text-dim">{proj.years}</span>
              </div>

              {proj.outcome && (
                <p className="reveal m-0 mt-5 border-l-2 border-[var(--accent)] pl-4 text-[clamp(1.02rem,1.3vw,1.15rem)] font-medium leading-[1.45] text-ink" style={{ '--d': '.12s' }}>
                  {proj.outcome}
                </p>
              )}

              <p className="reveal m-0 mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-dim" style={{ '--d': '.15s' }}>
                {proj.summary}
              </p>

              <div className="reveal mt-6 flex flex-wrap items-center gap-3" style={{ '--d': '.18s' }}>
                {proj.href && (
                  <a
                    href={proj.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-[var(--accent)]"
                  >
                    {proj.isPreview ? 'View live preview' : 'Visit the live site'}
                    <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                )}
                <a
                  href={whatsappUrl('general', `Hi Franklin, I saw the ${proj.company} case study and I’d like something similar.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsAppClick('case_study_hero', proj.slug)}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-3 text-[14px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
                >
                  <i aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-live" />
                  Build something similar
                </a>
              </div>
            </div>

            <div className="reveal md:col-span-6" style={{ '--d': '.2s' }}>
              <div className="group">
                <ProjectVisual project={proj} priority className="aspect-[4/3] rounded-[clamp(1.2rem,2vw,1.8rem)]" />
              </div>
            </div>
          </div>

          <Facts items={proj.meta} className="reveal mt-[clamp(2.4rem,4.5vw,3.4rem)]" />

          <dl className="reveal m-0 mt-8 grid grid-cols-2 gap-6 md:flex md:gap-14" style={{ '--d': '.22s' }}>
            {proj.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-none tracking-[-.045em]">{s.value}</dt>
                <dd className="m-0 mt-2 font-mono text-[.68rem] uppercase tracking-[.06em] text-dim">{s.label}</dd>
              </div>
            ))}
          </dl>

          {proj.testimonial?.quote && (
            <figure className="reveal m-0 mt-10 max-w-[68ch] rounded-2xl bg-well p-6 md:p-8" style={{ '--d': '.24s' }}>
              <blockquote className="m-0 text-[16px] leading-[1.6] text-ink">“{proj.testimonial.quote}”</blockquote>
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[.08em] text-dim">
                <strong className="font-semibold text-ink">{proj.testimonial.name}</strong>
                {proj.testimonial.role ? ` · ${proj.testimonial.role}` : ''}
              </figcaption>
            </figure>
          )}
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
