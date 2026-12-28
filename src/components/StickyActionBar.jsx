import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { whatsappUrl, onWhatsAppClick, trackCta } from '../lib/whatsapp'

/**
 * Compact floating bar on scroll with "Start a project" + "WhatsApp".
 * Appears after scrolling past the hero and hides near the footer or on /contact.
 * On case studies, it sits tucked out of the way when PartTabs are visible.
 */
export default function StickyActionBar() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)
  const isContact = pathname === '/contact'
  const isPricing = pathname === '/website-prices-nigeria' || pathname === '/pricing'
  const isCaseStudy = pathname.startsWith('/projects/') && pathname !== '/projects'

  useEffect(() => {
    if (isContact || isPricing) {
      setShow(false)
      return
    }
    const onScroll = () => {
      const footer = document.getElementById('contact')
      const nearEnd = footer && footer.getBoundingClientRect().top < window.innerHeight + 40
      const pastHero = window.scrollY > Math.max(window.innerHeight * 0.72, 480)
      setShow(pastHero && !nearEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname, isContact, isPricing])

  if (isContact || isPricing || isCaseStudy) return null

  return (
    <div
      aria-label="Quick actions"
      className={`fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-hairline bg-white/95 p-1.5 shadow-[0_12px_36px_-14px_rgba(24,24,27,.28)] backdrop-blur-md transition-[opacity,transform] duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'
      }`}
    >
      <Link
        to="/contact"
        onClick={() => trackCta('start_project_click', { location: 'sticky_bar', path: pathname })}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
      >
        Start a project
        <span aria-hidden="true">→</span>
      </Link>
      <a
        href={whatsappUrl('general')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onWhatsAppClick('sticky_bar', 'general')}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-hairline bg-white px-4 py-2.5 text-[13px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
      >
        <i aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-live" />
        WhatsApp
      </a>
    </div>
  )
}
