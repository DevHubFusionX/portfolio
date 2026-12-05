import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoFor, abs } from '../lib/seo'

// Find or create a <meta>/<link> tag in <head>
function tag(selector, create) {
  let el = document.head.querySelector(selector)
  if (!el) { el = create(); document.head.appendChild(el) }
  return el
}
const meta = (attr, key, value) => {
  const el = tag(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta')
    m.setAttribute(attr, key)
    return m
  })
  el.setAttribute('content', value)
}

/** Keeps the title, description, canonical, social tags and structured data in step with the page. */
export function useSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = seoFor(pathname)
    const url = page.noindex ? null : abs(page.path)
    const img = abs(page.image)
    document.title = page.title
    meta('name', 'description', page.description)
    meta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    meta('property', 'og:type', page.type)
    meta('property', 'og:title', page.title)
    meta('property', 'og:description', page.social || page.description)
    meta('property', 'og:image', img)
    meta('name', 'twitter:title', page.title)
    meta('name', 'twitter:description', page.social || page.description)
    meta('name', 'twitter:image', img)
    const canon = tag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
    if (url) { canon.href = url; meta('property', 'og:url', url) } else canon.remove()
    const ld = tag('script[type="application/ld+json"]', () => Object.assign(document.createElement('script'), { type: 'application/ld+json' }))
    if (page.jsonld) ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': page.jsonld })
    else ld.remove()
  }, [pathname])
}
