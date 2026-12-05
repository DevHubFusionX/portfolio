import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTarget } from '../lib/smoothScroll'

// New page: start at the top (or at its #section). Same page, new #section: glide there.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(pathname)
  useEffect(() => {
    const samePage = prevPath.current === pathname
    prevPath.current = pathname
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { scrollToTarget(el, { immediate: !samePage }); return }
    }
    if (!samePage) scrollToTarget(0, { immediate: true })
  }, [pathname, hash])
  return null
}
