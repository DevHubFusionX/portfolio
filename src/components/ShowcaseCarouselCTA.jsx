import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { showcaseTree } from '../data/showcase'
import { lockScroll, scrollToTarget } from '../lib/smoothScroll'

const ShowcaseCarouselCanvas = lazy(() => import('./ShowcaseCarouselCanvas'))

class WebGLErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function StaticFallback({ items }) {
  return (
    <div className="mx-auto flex h-full max-w-[1240px] items-center gap-6 overflow-x-auto px-[clamp(20px,4vw,56px)]">
      {items.map((item) => (
        <div key={item.id} className="w-[320px] shrink-0">
          <img
            src={item.cover}
            alt={item.title}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-xl object-cover ring-1 ring-white/10"
          />
          <div className="mt-3 flex items-baseline justify-between text-sm">
            <span className="font-medium text-paper">{item.title}</span>
            <span className="font-mono text-[11px] uppercase tracking-[.08em] text-white/45">{item.sector}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

export default function ShowcaseCarouselCTA() {
  const items = showcaseTree
  const navigate = useNavigate()
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const dragOffsetRef = useRef(0)
  const dragVelRef = useRef(0)
  const subTargetRotRef = useRef(0)
  const subVelRef = useRef(0)
  const dragActiveRef = useRef(false)
  const dragDistRef = useRef(0)
  const pointerStartRef = useRef({ x: 0, lastX: 0, lastTime: 0 })
  const overscrollRef = useRef(0)
  const unlockScrollRef = useRef(null)

  const [mount3D, setMount3D] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [hoveredSub, setHoveredSub] = useState(null)
  const [activeTreeIndex, setActiveTreeIndex] = useState(0)
  const [focusedIndex, setFocusedIndex] = useState(null)
  const [activeSubIndex, setActiveSubIndex] = useState(0)

  const isZoomed = focusedIndex !== null
  const currentProject = isZoomed ? items[focusedIndex] : items[activeTreeIndex] || items[0]
  const currentSection = isZoomed ? currentProject.sections[activeSubIndex] || currentProject.sections[0] : null

  // Mount WebGL canvas only when approaching the section
  useEffect(() => {
    const el = sectionRef.current
    if (!el || mount3D) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount3D(true)
          io.disconnect()
        }
      },
      { rootMargin: '700px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [mount3D])

  // Align stage into full view if user clicked early, then lock background scroll cleanly
  useEffect(() => {
    if (!isZoomed) {
      unlockScrollRef.current?.()
      unlockScrollRef.current = null
      return
    }
    let timer = 0
    const el = sectionRef.current
    const r = el?.getBoundingClientRect()
    const needsAlign = r && (r.top > 4 || r.bottom < window.innerHeight - 4)

    if (needsAlign) {
      const targetY =
        r.top > 4
          ? r.top + window.scrollY
          : r.top + window.scrollY + r.height - window.innerHeight
      scrollToTarget(Math.round(targetY), { duration: 0.42 })
      timer = window.setTimeout(() => {
        if (!unlockScrollRef.current) unlockScrollRef.current = lockScroll()
      }, 460)
    } else if (!unlockScrollRef.current) {
      unlockScrollRef.current = lockScroll()
    }

    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [isZoomed])

  useEffect(() => () => unlockScrollRef.current?.(), [])

  const exitZoom = useCallback(() => {
    overscrollRef.current = 0
    dragVelRef.current = 0
    setFocusedIndex(null)
    setHoveredSub(null)
    setActiveSubIndex(0)
    subTargetRotRef.current = 0
    subVelRef.current = 0
  }, [])

  const selectProject = useCallback((idx) => {
    overscrollRef.current = 0
    dragVelRef.current = 0
    subTargetRotRef.current = 0
    subVelRef.current = 0
    setActiveSubIndex(0)
    setHoveredIndex(null)
    setFocusedIndex(idx)
  }, [])

  const stepSection = useCallback(
    (dir) => {
      if (!isZoomed) return
      const count = currentProject.sections.length
      const nextIdx = clamp(activeSubIndex + dir, 0, count - 1)
      overscrollRef.current = 0
      subTargetRotRef.current = -(nextIdx / count) * Math.PI * 2
      subVelRef.current = 0
    },
    [isZoomed, currentProject, activeSubIndex],
  )

  const jumpToBranch = useCallback(
    (idx) => {
      const el = sectionRef.current
      if (!el) return
      if (isZoomed) exitZoom()
      const rect = el.getBoundingClientRect()
      const top = rect.top + window.scrollY
      const vh = window.innerHeight
      const total = Math.max(rect.height - vh, vh)
      const targetY = top + (idx / Math.max(items.length - 1, 1)) * total
      scrollToTarget(Math.round(targetY))
    },
    [isZoomed, exitZoom, items.length],
  )

  const openCurrentProject = useCallback(() => {
    if (!currentProject) return
    unlockScrollRef.current?.()
    unlockScrollRef.current = null
    if (currentProject.to) {
      navigate(currentProject.to)
    } else if (currentProject.href) {
      window.open(currentProject.href, '_blank', 'noopener,noreferrer')
    }
  }, [currentProject, navigate])

  useEffect(() => {
    if (!isZoomed) return
    const onKey = (e) => {
      if (e.key === 'Escape') exitZoom()
      else if (e.key === 'ArrowRight') stepSection(1)
      else if (e.key === 'ArrowLeft') stepSection(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isZoomed, exitZoom, stepSection])

  // Capture wheel globally while zoomed: smooth bounded section scroll + auto-exit past edges
  useEffect(() => {
    if (!isZoomed) return
    const count = currentProject.sections.length
    const minRot = -((count - 1) / count) * Math.PI * 2

    const onWheel = (e) => {
      e.preventDefault()
      e.stopPropagation()
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (!delta) return

      const atStart = subTargetRotRef.current >= -0.02 && delta < 0
      const atEnd = subTargetRotRef.current <= minRot + 0.02 && delta > 0

      if (atStart || atEnd) {
        overscrollRef.current += Math.abs(delta)
        if (overscrollRef.current > 180) exitZoom()
        return
      }

      overscrollRef.current = 0
      subVelRef.current = 0
      const step = clamp(-delta * 0.0014, -0.18, 0.18)
      subTargetRotRef.current = clamp(subTargetRotRef.current + step, minRot, 0)
    }

    const onDocPointerDown = (e) => {
      if (stageRef.current && !stageRef.current.contains(e.target)) {
        exitZoom()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false, capture: true })
    document.addEventListener('pointerdown', onDocPointerDown, true)
    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true })
      document.removeEventListener('pointerdown', onDocPointerDown, true)
    }
  }, [isZoomed, currentProject, exitZoom])

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    if (e.target.closest('a, button')) return
    dragActiveRef.current = true
    dragDistRef.current = 0
    dragVelRef.current = 0
    subVelRef.current = 0
    setDragging(true)
    const now = performance.now()
    pointerStartRef.current = { x: e.clientX, lastX: e.clientX, lastTime: now }
  }

  useEffect(() => {
    const onPointerMove = (e) => {
      if (!dragActiveRef.current) return
      const now = performance.now()
      const dx = e.clientX - pointerStartRef.current.lastX
      const dt = Math.max((now - pointerStartRef.current.lastTime) / 1000, 0.008)
      dragDistRef.current += Math.abs(dx)

      const angleStep = dx * 0.0046
      if (isZoomed) {
        const count = currentProject.sections.length
        const minRot = -((count - 1) / count) * Math.PI * 2
        overscrollRef.current = 0
        subTargetRotRef.current = clamp(subTargetRotRef.current + angleStep, minRot, 0)
        subVelRef.current = clamp(angleStep / dt, -2.4, 2.4)
      } else {
        dragOffsetRef.current += angleStep
        dragVelRef.current = clamp(angleStep / dt, -3.2, 3.2)
      }

      pointerStartRef.current.lastX = e.clientX
      pointerStartRef.current.lastTime = now
    }

    const onPointerUp = () => {
      if (!dragActiveRef.current) return
      dragActiveRef.current = false
      setDragging(false)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [isZoomed, currentProject])

  const cursorCls = dragging
    ? 'cursor-grabbing'
    : (isZoomed ? hoveredSub !== null : hoveredIndex !== null)
      ? 'cursor-pointer'
      : isZoomed
        ? 'cursor-zoom-out'
        : 'cursor-grab'

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-label="Interactive project archive"
      className="relative hidden h-[270vh] bg-[#111113] text-paper md:block"
    >
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        className={`sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden px-[clamp(20px,4vw,56px)] pb-8 pt-10 ${cursorCls}`}
      >
        {/* Full-bleed WebGL Canvas */}
        <div className="absolute inset-0 z-[1] select-none">
          {mount3D ? (
            <WebGLErrorBoundary fallback={<StaticFallback items={items} />}>
              <Suspense fallback={<StaticFallback items={items} />}>
                <ShowcaseCarouselCanvas
                  items={items}
                  sectionRef={sectionRef}
                  dragOffsetRef={dragOffsetRef}
                  dragVelRef={dragVelRef}
                  dragActiveRef={dragActiveRef}
                  dragDistRef={dragDistRef}
                  hoveredIndex={hoveredIndex}
                  activeTreeIndex={activeTreeIndex}
                  focusedIndex={focusedIndex}
                  onHover={setHoveredIndex}
                  onSelectProject={selectProject}
                  onActiveTreeChange={setActiveTreeIndex}
                  subTargetRotRef={subTargetRotRef}
                  subVelRef={subVelRef}
                  hoveredSub={hoveredSub}
                  onHoverSub={setHoveredSub}
                  activeSubIndex={activeSubIndex}
                  onSubIndexChange={setActiveSubIndex}
                  onCenterCardClick={openCurrentProject}
                  onExitZoom={exitZoom}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <StaticFallback items={items} />
          )}
        </div>

        {/* Soft edge vignette in pure CSS (zero GPU post-pass cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              'radial-gradient(ellipse 80% 72% at 50% 50%, rgba(17,17,19,0) 45%, rgba(17,17,19,0.72) 100%)',
          }}
        />

        {/* Top Editorial Header */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1240px] border-b border-white/10 pb-5">
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="m-0 font-mono text-[.7rem] uppercase tracking-[.18em] text-white/50">
                {isZoomed ? `${currentProject.title} · ${currentSection?.label}` : 'Selected archive'}
              </p>
              <h2
                className="m-0 mt-2.5 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-semibold lowercase leading-[1.04] tracking-[-.03em] text-paper"
                style={{ fontVariationSettings: "'opsz' 48" }}
              >
                {isZoomed ? (
                  <>
                    exploring <span className="text-rose">{currentProject.title.toLowerCase()}</span>
                  </>
                ) : (
                  <>
                    seen the work? <span className="text-rose">let’s build yours.</span>
                  </>
                )}
              </h2>
            </div>

            <div className="pointer-events-auto flex items-center gap-6 pb-1 font-mono text-[.72rem] uppercase tracking-[.12em]">
              {isZoomed ? (
                <>
                  <span className="flex items-center gap-3 text-white/60">
                    <button
                      type="button"
                      onClick={() => stepSection(-1)}
                      aria-label="Previous section"
                      className="cursor-pointer border-0 bg-transparent p-0 text-base leading-none text-white/60 transition-colors hover:text-paper"
                    >
                      ‹
                    </button>
                    <span className="tabular-nums">
                      {String(activeSubIndex + 1).padStart(2, '0')} / {String(currentProject.sections.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepSection(1)}
                      aria-label="Next section"
                      className="cursor-pointer border-0 bg-transparent p-0 text-base leading-none text-white/60 transition-colors hover:text-paper"
                    >
                      ›
                    </button>
                  </span>
                  <button
                    type="button"
                    onClick={exitZoom}
                    className="cursor-pointer border-0 border-b border-white/25 bg-transparent px-0 pb-0.5 font-mono text-[.72rem] uppercase tracking-[.12em] text-white/80 transition-colors hover:border-rose hover:text-rose"
                  >
                    ← Back to archive
                  </button>
                </>
              ) : (
                <span className="tabular-nums text-white/45">
                  {String(activeTreeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right-edge Architectural Branch Index (no pills or dots) */}
        {!isZoomed && (
          <nav
            aria-label="Project archive index"
            className="pointer-events-auto absolute right-[clamp(20px,4vw,56px)] top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
          >
            {items.map((item, i) => {
              const active = i === activeTreeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToBranch(i)}
                  className={`cursor-pointer border-0 bg-transparent p-0 font-mono text-[.68rem] uppercase tracking-[.12em] transition-colors ${
                    active ? 'text-paper' : 'text-white/30 hover:text-white/75'
                  }`}
                >
                  <span className="mr-2 tabular-nums text-white/35">{String(i + 1).padStart(2, '0')}</span>
                  {item.title}
                </button>
              )
            })}
          </nav>
        )}

        {/* Bottom Editorial Footer & Primary CTA */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1240px] border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="pointer-events-auto flex flex-wrap items-baseline gap-y-2">
              <span className="text-[15px] font-semibold tracking-[-.01em] text-paper">
                {currentProject.title}
              </span>
              <span className="ml-4 border-l border-white/15 pl-4 text-[13.5px] text-white/55">
                {isZoomed ? currentProject.summary : currentProject.sector}
              </span>

              <span className="ml-4 border-l border-white/15 pl-4">
                {!isZoomed ? (
                  <button
                    type="button"
                    onClick={() => selectProject(activeTreeIndex)}
                    className="cursor-pointer border-0 border-b border-white/25 bg-transparent p-0 pb-px font-mono text-[.7rem] uppercase tracking-[.1em] text-white/80 transition-colors hover:border-rose hover:text-rose"
                  >
                    Explore sections ({currentProject.sections.length}) →
                  </button>
                ) : currentProject.to ? (
                  <Link
                    to={currentProject.to}
                    className="border-b border-white/25 pb-px font-mono text-[.7rem] uppercase tracking-[.1em] text-white/80 no-underline transition-colors hover:border-rose hover:text-rose"
                  >
                    Read case study ↗
                  </Link>
                ) : (
                  <a
                    href={currentProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-white/25 pb-px font-mono text-[.7rem] uppercase tracking-[.1em] text-white/80 no-underline transition-colors hover:border-rose hover:text-rose"
                  >
                    Visit live site ↗
                  </a>
                )}
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-6">
              <Link
                to="/projects"
                className="border-b border-white/25 pb-0.5 text-[14px] font-medium text-white/75 no-underline transition-colors hover:border-paper hover:text-paper"
              >
                All projects <span aria-hidden="true">↗</span>
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-rose px-6 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-white hover:text-ink"
              >
                Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
