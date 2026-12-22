import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProjectVisual from './ProjectVisual'
import { useMediaQuery } from '../hooks/useMediaQuery'

/**
 * Case cards that stick and stack as you scroll (desktop). The card being
 * covered shrinks and darkens slightly. A "View case" cursor follows the mouse.
 */
export default function CasesStack({ projects, numbered = false }) {
  const desktop = useMediaQuery('(min-width: 768px)')
  const listRef = useRef(null)
  const cursorRef = useRef(null)
  // Phones: summaries start as two lines with a "More" button, so the cards stay short
  const [open, setOpen] = useState(() => new Set())
  const toggle = (slug) => setOpen((prev) => {
    const next = new Set(prev)
    next.has(slug) ? next.delete(slug) : next.add(slug)
    return next
  })

  // Stack effect
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const cards = [...list.querySelectorAll('[data-card]')]
    const reset = () => cards.forEach((c) => { c.style.transform = ''; c.style.setProperty('--cp', 0) })
    if (!desktop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reset(); return }
    let raf = 0
    const update = () => {
      raf = 0
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        const h = card.offsetHeight
        const top = card.getBoundingClientRect().top
        const nextTop = next.getBoundingClientRect().top
        const cp = Math.max(0, Math.min(1, (top + h - nextTop) / h))
        card.style.transform = `scale(${1 - cp * 0.06})`
        card.style.setProperty('--cp', cp.toFixed(3))
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      reset()
    }
  }, [desktop, projects])

  // Custom cursor
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const moveCursor = (e) => {
    const c = cursorRef.current
    if (!c) return
    c.style.left = `${e.clientX}px`
    c.style.top = `${e.clientY}px`
  }
  const showCursor = (on) => cursorRef.current?.classList.toggle('on', on)

  useEffect(() => {
    if (!fine) return
    const hide = () => cursorRef.current?.classList.remove('on')
    window.addEventListener('scroll', hide, { passive: true })
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('scroll', hide)
      window.removeEventListener('blur', hide)
    }
  }, [fine])

  return (
    <>
      <div ref={listRef} className="mx-auto max-w-[1180px]">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            id={`case-${p.slug}`}
            className={`relative scroll-mt-24 md:sticky md:top-[5.5rem] ${i ? 'mt-6 md:mt-[clamp(3.5rem,9vh,7rem)]' : ''}`}
          >
            <div
              data-card
              onMouseMove={fine ? moveCursor : undefined}
              onMouseEnter={fine ? () => showCursor(true) : undefined}
              onMouseLeave={fine ? () => showCursor(false) : undefined}
              className={`group relative grid origin-top gap-1.5 rounded-2xl border border-black/[.07] bg-white p-[5px] shadow-[0_-10px_30px_-18px_rgba(23,18,15,.25),0_30px_60px_-40px_rgba(23,18,15,.3)] after:pointer-events-none after:absolute after:inset-0 after:z-[5] after:rounded-[inherit] after:bg-ink after:opacity-[calc(var(--cp,0)*.16)] after:content-[''] md:min-h-[clamp(520px,72vh,600px)] md:grid-cols-[58fr_42fr] md:rounded-[20px] md:p-1.5 ${
                fine ? 'md:cursor-none' : ''
              }`}
            >
              <ProjectVisual project={p} className="aspect-[11/9] rounded-[14px] md:aspect-auto" />

              <div className="relative flex flex-col rounded-[14px] bg-panel px-[clamp(22px,3vw,34px)] pb-[30px] pt-8">
                <div className="flex items-center gap-3 pr-14">
                  <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[10px] bg-ink font-display text-sm font-bold text-white">
                    {p.company.slice(0, 1)}
                  </span>
                  <span className="min-w-0">
                    <b className="block text-[15px] font-semibold leading-tight">{p.company}</b>
                    <span className="mt-0.5 block text-[13.5px] leading-tight text-[#8b8b93]">{p.role}</span>
                  </span>
                  <span className="ml-auto hidden text-[13px] tabular-nums text-[#8b8b93] md:inline">
                    {numbered && <span className="mr-2 font-mono">{String(i + 1).padStart(2, '0')}</span>}
                    {p.years}
                  </span>
                </div>

                <p
                  className={`mt-[26px] inline-flex items-center gap-[7px] self-start font-mono text-[11px] uppercase tracking-[.12em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-current ${
                    /now|live/i.test(p.status) ? 'text-[#0a7d66]' : 'text-rose'
                  }`}
                >
                  {p.status}
                </p>
                <h3
                  className="mt-3 max-w-[17ch] font-display text-[clamp(28px,2.5vw,36px)] font-normal leading-[1.1] tracking-[-.03em]"
                  style={{ fontVariationSettings: "'opsz' 48" }}
                >
                  {p.title}
                </h3>
                {desktop ? (
                  <p className="mb-[30px] mt-4 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#71717a]">{p.summary}</p>
                ) : (
                  <div className="mb-6 mt-3">
                    <p
                      id={`summary-${p.slug}`}
                      className={`m-0 text-[15px] leading-[1.6] text-[#71717a] ${open.has(p.slug) ? '' : 'line-clamp-2'}`}
                    >
                      {p.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggle(p.slug)}
                      aria-expanded={open.has(p.slug)}
                      aria-controls={`summary-${p.slug}`}
                      className="relative z-[4] -ml-1 mt-1 inline-flex items-center gap-1.5 rounded-full px-1 py-2 text-[14px] font-semibold text-ink"
                    >
                      {open.has(p.slug) ? 'Less' : 'More'}
                      <span aria-hidden="true" className={`inline-block text-[11px] transition-transform duration-200 ${open.has(p.slug) ? 'rotate-180' : ''}`}>▾</span>
                    </button>
                  </div>
                )}

                <div className="mt-auto flex items-end justify-between gap-5 border-t border-black/[.09] pt-[22px]">
                  <dl className="grid flex-1 grid-cols-2 gap-5">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <dt className="font-display text-[25px] font-medium leading-none tracking-[-.03em] md:text-[32px]" style={{ fontVariationSettings: "'opsz' 32" }}>
                          {s.value}
                        </dt>
                        <dd className="m-0 mt-2 text-[13px] leading-[1.35] text-[#8b8b93]">{s.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute right-6 top-[23px] grid h-11 w-11 place-items-center rounded-full bg-ink text-[17px] text-white transition-transform duration-300 group-hover:-rotate-45"
                >
                  →
                </span>
              </div>

              <Link
                to={`/projects/${p.slug}`}
                aria-label={`View the ${p.company} case study`}
                className={`absolute inset-0 z-[3] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${fine ? 'md:cursor-none' : ''}`}
              />
            </div>
          </article>
        ))}
      </div>

      {fine && (
        <div ref={cursorRef} className="case-cursor" aria-hidden="true">
          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-3.5 font-mono text-[11px] uppercase tracking-[.12em] text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)]">
            View case <span className="text-[.95em]">→</span>
          </span>
        </div>
      )}
    </>
  )
}
