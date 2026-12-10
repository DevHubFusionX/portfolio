import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Smooth scrolling (Lenis) for the whole site.
 *
 * Everything that moves or freezes the page goes through here, so nothing
 * fights Lenis:
 *   scrollToTarget('#contact')  smooth-scroll to an element (lands below the fixed nav via scroll-margin-top)
 *   scrollToTarget(0)           back to top
 *   const unlock = lockScroll() freeze the page (menus, modals); call unlock() to release
 *
 * Elements that scroll on their own (the resume modal, the mobile menu) carry
 * `data-lenis-prevent`, so the wheel scrolls them and not the page.
 * Phones keep their native touch scrolling. With "reduce motion" on, Lenis is off.
 */
let lenis = null
let locks = 0
let pending = null // a scroll asked for while the page was locked

export function initSmoothScroll() {
  if (lenis || typeof window === 'undefined') return lenis
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09, // lower = glides longer
    wheelMultiplier: 1,
    anchors: false, // in-page links are handled below (with scroll-margin offsets)
  })

  // Stay still behind the loading screen
  if (document.documentElement.classList.contains('is-loading')) {
    lenis.stop()
    window.addEventListener('site:ready', () => { if (!locks) lenis.start() }, { once: true })
  }

  document.addEventListener('click', onLinkClick)
  return lenis
}

export const getLenis = () => lenis

/** Freeze page scrolling. Returns a function that releases it. */
export function lockScroll() {
  locks++
  if (lenis) lenis.stop()
  else document.body.style.overflow = 'hidden'
  let released = false
  return () => {
    if (released) return
    released = true
    locks = Math.max(0, locks - 1)
    if (locks) return
    if (lenis) {
      if (!document.documentElement.classList.contains('is-loading')) lenis.start()
    } else document.body.style.overflow = ''
    if (pending) { const run = pending; pending = null; requestAnimationFrame(run) }
  }
}

/** Scroll to an element, a selector, or a number (px). */
export function scrollToTarget(target, { immediate = false, duration = 1.3 } = {}) {
  const run = () => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (el == null) return
    if (typeof el === 'number') {
      if (lenis) lenis.scrollTo(el, { immediate, force: true, duration: immediate ? 0 : duration })
      else window.scrollTo({ top: el, behavior: immediate ? 'auto' : 'smooth' })
      return
    }
    // Lenis already honours the element's scroll-margin-top (e.g. scroll-mt-24)
    if (lenis) {
      lenis.scrollTo(el, { immediate, force: true, duration: immediate ? 0 : duration })
    } else {
      el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
    }
  }
  // If a menu or modal is still closing, scroll once it has let go of the page
  if (locks) pending = run
  else run()
}

// Same-page "#section" links glide instead of jumping
function onLinkClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const a = e.target.closest?.('a[href]')
  if (!a || a.target === '_blank') return
  const url = new URL(a.href, location.href)
  if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return
  let el
  try { el = document.querySelector(decodeURIComponent(url.hash)) } catch { return }
  if (!el) return
  e.preventDefault()
  scrollToTarget(el)
}
