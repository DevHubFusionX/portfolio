import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { useResume } from './ResumeModal'
import { lockScroll } from '../lib/smoothScroll'
import { useMediaQuery } from '../hooks/useMediaQuery'
import LogoMark from './LogoMark'

const links = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/website-prices-nigeria', label: 'Pricing' },
  { to: '/blog', label: 'Guides' },
  { to: '/contact', label: 'Contact' },
]

const linkCls = ({ isActive }) =>
  `rounded-full px-3 py-2.5 text-sm font-medium leading-none no-underline transition-colors hover:bg-well ${
    isActive ? 'bg-well' : ''
  }`

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const desktop = useMediaQuery('(min-width: 768px)')
  const lastY = useRef(0)
  const dirDelta = useRef(0)
  const { pathname } = useLocation()
  const openResume = useResume()

  // Close mobile menu if viewport widens to desktop so scroll never stays locked
  useEffect(() => {
    if (desktop && open) setOpen(false)
  }, [desktop, open])

  // Close the menu and reveal the nav when the page changes
  useEffect(() => {
    setOpen(false)
    setHidden(false)
    lastY.current = window.scrollY
    dirDelta.current = 0
  }, [pathname])

  useEffect(() => {
    lastY.current = window.scrollY
    const onScroll = () => {
      const y = Math.max(0, window.scrollY)
      const delta = y - lastY.current
      lastY.current = y

      setScrolled(y > 24)

      if (y <= 80) {
        dirDelta.current = 0
        setHidden(false)
        return
      }

      if (delta === 0) return

      // Accumulate movement in the current direction to filter micro-jitter
      if ((delta > 0 && dirDelta.current < 0) || (delta < 0 && dirDelta.current > 0)) {
        dirDelta.current = delta
      } else {
        dirDelta.current += delta
      }

      if (dirDelta.current > 12) {
        setHidden(true)
      } else if (dirDelta.current < -6) {
        setHidden(false)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll and close on Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      unlock()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      {/* ───── Desktop: centred capsule ───── */}
      <header
        className={`pointer-events-none fixed inset-x-0 top-[18px] z-50 hidden justify-center px-[clamp(20px,4vw,56px)] will-change-[transform,opacity,filter] transition-[transform,opacity,filter] motion-reduce:transition-none md:flex ${
          hidden
            ? '-translate-y-[calc(100%+28px)] scale-[0.94] opacity-0 blur-[4px] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]'
            : 'translate-y-0 scale-100 opacity-100 blur-0 duration-[550ms] ease-rise'
        }`}
      >
        <nav
          aria-label="Primary"
          className={`flex items-center gap-1.5 rounded-full border border-hairline bg-white/90 p-1.5 backdrop-blur-md transition-shadow duration-300 ${
            hidden ? 'pointer-events-none' : 'pointer-events-auto'
          } ${
            scrolled ? 'shadow-[0_6px_24px_rgba(24,24,27,.08)]' : ''
          }`}
        >
          <Logo />
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>{l.label}</NavLink>
          ))}
          <button
            type="button"
            onClick={openResume}
            className="cursor-pointer rounded-full border-0 bg-ink px-3.5 py-2.5 font-sans text-sm font-semibold leading-none text-white transition-colors hover:bg-rose"
          >
            Resume
          </button>
        </nav>
      </header>

      {/* ───── Mobile: full-width bar + full-screen menu ───── */}
      <header
        className={`fixed inset-x-0 top-3 z-50 px-3 will-change-[transform,opacity,filter] transition-[transform,opacity,filter] motion-reduce:transition-none md:hidden ${
          hidden && !open
            ? 'pointer-events-none -translate-y-[calc(100%+24px)] scale-[0.96] opacity-0 blur-[4px] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]'
            : 'translate-y-0 scale-100 opacity-100 blur-0 duration-[550ms] ease-rise'
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-full bg-white p-1.5 transition-shadow duration-300 ${
            open ? '' : 'border border-hairline'
          } ${scrolled && !open ? 'shadow-[0_6px_24px_rgba(24,24,27,.1)]' : ''}`}
        >
          <Logo size="lg" />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-ink text-white"
          >
            <span className="relative block h-3 w-[18px]">
              <span className={`absolute left-0 h-[1.5px] w-[18px] bg-current transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0.5'}`} />
              <span className={`absolute left-0 h-[1.5px] w-[18px] bg-current transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[8.5px]'}`} />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}

function Logo({ size = 'sm' }) {
  const s = size === 'lg' ? 'h-11 w-11' : 'h-8 w-8'
  return (
    <Link
      to="/"
      aria-label={`${site.name}, home`}
      className={`grid place-items-center rounded-full bg-ink text-white no-underline transition-transform duration-300 hover:scale-105 ${s}`}
    >
      <LogoMark className="h-[56%] w-[56%]" />
    </Link>
  )
}

function MobileMenu({ open, onClose }) {
  const openResume = useResume()
  const items = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Pricing', to: '/website-prices-nigeria' },
    { label: 'Guides', to: '/blog' },
    { label: 'Contact', to: '/contact' },
    { label: 'Resume', href: site.resumeUrl, resume: true },
  ]
  const linkClass =
    'flex items-baseline justify-between border-b border-white/10 py-[18px] font-display text-[clamp(30px,9vw,38px)] font-bold leading-none tracking-[-.045em] text-white no-underline'

  return (
    <div
      id="mobile-menu"
      data-lenis-prevent
      aria-hidden={!open}
      className={`fixed inset-1.5 z-40 flex flex-col overflow-y-auto rounded-[28px] bg-[#111113] px-7 pb-8 pt-24 transition-[opacity,visibility,transform] duration-300 ease-settle md:hidden ${
        open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
      }`}
    >
      <nav aria-label="Mobile">
        {items.map((it, i) => {
          const inner = (
            <>
              <span>{it.label}</span>
              <span className="font-mono text-[11px] font-normal tracking-[.12em] text-white/40">
                {String(i).padStart(2, '0')}
              </span>
            </>
          )
          const style = {
            transitionDelay: open ? `${0.06 + i * 0.05}s` : '0s',
          }
          const anim = `transition-[opacity,transform] duration-500 ease-settle ${open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`
          if (it.to) {
            return (
              <Link key={it.label} to={it.to} onClick={onClose} className={`${linkClass} ${anim}`} style={style} tabIndex={open ? 0 : -1}>
                {inner}
              </Link>
            )
          }
          return (
            <a
              key={it.label}
              href={it.href}
              onClick={(e) => {
                onClose()
                if (it.resume) openResume(e)
              }}
              className={`${linkClass} ${anim}`}
              style={style}
              tabIndex={open ? 0 : -1}
            >
              {inner}
            </a>
          )
        })}
      </nav>

      <div className={`mt-auto pt-10 transition-opacity duration-500 ${open ? 'opacity-100 delay-300' : 'opacity-0'}`}>
        <p className="m-0 inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[.04em] text-white/60">
          <i className="h-[7px] w-[7px] rounded-full bg-[#2fce6a]" />
          {site.status}
        </p>
        <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="mt-3 block text-[16px] font-medium text-white no-underline">
          {site.email}
        </a>
        {site.socials.slice(0, 1).map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="mt-3 block text-[16px] font-medium text-white no-underline">
            {s.label} ↗
          </a>
        ))}
      </div>
    </div>
  )
}
