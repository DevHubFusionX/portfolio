import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTarget } from '../lib/smoothScroll'

// New page: start at the top (or at its #section). Same page, new #section: glide there.
// Retries briefly on #hash links in case the target page is still resolving via React.lazy.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(pathname)

  useEffect(() => {
    const samePage = prevPath.current === pathname
    prevPath.current = pathname

    if (!hash) {
      if (!samePage) scrollToTarget(0, { immediate: true })
      return
    }

    let raf = 0
    let tries = 0
    const tryScroll = () => {
      let el = null
      try {
        el = document.querySelector(decodeURIComponent(hash))
      } catch {
        return
      }
      if (el) {
        scrollToTarget(el, { immediate: !samePage })
        return
      }
      if (tries++ < 30) {
        raf = requestAnimationFrame(tryScroll)
      } else if (!samePage) {
        scrollToTarget(0, { immediate: true })
      }
    }

    tryScroll()
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])

  return null
}
