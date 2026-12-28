import { useState } from 'react'
import InView from './InView'
import { site } from '../data/site'
import { Link } from 'react-router-dom'
import { scrollToTarget } from '../lib/smoothScroll'
import { whatsappUrl, onWhatsAppClick, trackCta } from '../lib/whatsapp'

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <InView
      as="footer"
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-ink px-[clamp(20px,4vw,56px)] pb-7 pt-[clamp(3.5rem,8vw,6.5rem)] text-paper md:pb-9"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col">
        <div className="reveal flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 pb-6 md:pb-10">
          <span className="font-mono text-[.66rem] uppercase tracking-[.18em] text-white/50 md:text-[.7rem] md:tracking-[.2em]">get in touch</span>
          <span className="inline-flex items-center gap-[.7ch] font-mono text-[.66rem] uppercase tracking-[.12em] text-white/80 md:text-[.7rem] md:tracking-[.14em]">
            <i className="pulse-dot h-[7px] w-[7px] rounded-full bg-rose" />
            available for work
          </span>
        </div>

        <p
          className="reveal mt-8 max-w-[17ch] font-display text-[clamp(1.55rem,4.2vw,2.75rem)] font-semibold lowercase leading-[1.06] tracking-[-.025em] md:mt-11"
          style={{ '--d': '.1s' }}
        >
          Let’s make complex software feel <span className="text-rose">simple</span>.
        </p>

        <div className="reveal mt-6 flex flex-wrap items-center gap-3 md:mt-8" style={{ '--d': '.15s' }}>
          <Link
            to="/contact"
            onClick={() => trackCta('start_project_click', { location: 'footer' })}
            className="group inline-flex w-fit items-center gap-2.5 rounded-full bg-rose px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-white hover:text-ink md:px-6 md:py-3.5 md:text-[15px]"
          >
            Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <a
            href={whatsappUrl('general')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsAppClick('footer', 'general')}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[14.5px] font-semibold leading-none text-paper no-underline transition-colors hover:border-live hover:text-white md:px-6 md:py-3.5 md:text-[15px]"
          >
            <i aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />
            WhatsApp me
          </a>
        </div>

        <nav aria-label="Services and guides" className="reveal mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/10 pt-6 font-mono text-[.68rem] uppercase tracking-[.09em] text-white/55" style={{ '--d': '.18s' }}>
          <Link to="/website-prices-nigeria" className="text-inherit no-underline transition-colors hover:text-paper">Pricing</Link>
          <Link to="/web-design-lagos" className="text-inherit no-underline transition-colors hover:text-paper">Web Design Lagos</Link>
          <Link to="/shortlet-website-design-nigeria" className="text-inherit no-underline transition-colors hover:text-paper">Shortlet Websites</Link>
          <Link to="/hotel-website-design-lagos" className="text-inherit no-underline transition-colors hover:text-paper">Hotel Websites</Link>
          <Link to="/event-centre-website-design-nigeria" className="text-inherit no-underline transition-colors hover:text-paper">Event Centres</Link>
          <Link to="/whatsapp-ordering-website-nigeria" className="text-inherit no-underline transition-colors hover:text-paper">WhatsApp Ordering</Link>
          <Link to="/design-engineer-for-agencies" className="text-inherit no-underline transition-colors hover:text-paper">For Agencies</Link>
          <Link to="/full-stack-developer-for-hire" className="text-inherit no-underline transition-colors hover:text-paper">Full-Stack Hiring</Link>
          <Link to="/blog" className="text-inherit no-underline transition-colors hover:text-paper">Guides</Link>
        </nav>

        <div className="reveal mt-7 flex flex-col gap-y-5 md:mt-10 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-8" style={{ '--d': '.2s' }}>
          <div className="flex min-w-0 items-center gap-[1.1ch]">
            <a
              href={`mailto:${site.email}`}
              className="min-w-0 truncate font-display text-[clamp(1.1rem,5vw,1.25rem)] font-medium leading-tight tracking-[-.02em] text-paper no-underline transition-colors hover:text-rose md:text-[clamp(1.25rem,2.4vw,1.75rem)]"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className={`shrink-0 cursor-pointer rounded-full border px-[.8em] py-[.45em] font-mono text-[.6rem] uppercase tracking-[.12em] transition-colors ${
                copied
                  ? 'border-rose bg-rose text-ink'
                  : 'border-white/20 text-white/50 hover:border-rose hover:text-rose'
              }`}
            >
              {copied ? 'copied' : 'copy'}
            </button>
          </div>

          <nav aria-label="Elsewhere" className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:gap-6">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-[.5ch] font-mono text-[.72rem] uppercase tracking-[.09em] text-white/70 no-underline transition-colors hover:text-paper md:text-[.78rem]"
              >
                {s.label}
                <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            ))}
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="outline-mark mt-[clamp(2.2rem,6vw,4.5rem)] select-none whitespace-nowrap font-display text-[clamp(1.9rem,10.4vw,8.25rem)] font-bold lowercase leading-[.86] tracking-[-.04em]"
        >
          {site.name}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/10 pt-5 font-mono text-[.66rem] tracking-[.05em] text-white/50 md:mt-6 md:pt-6 md:text-[.7rem]">
          <span>© {new Date().getFullYear()} {site.name.toLowerCase()} · devhubfusionx · {site.location} · {site.phone}</span>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group inline-flex cursor-pointer items-center gap-[.5ch] uppercase tracking-[.08em] transition-colors hover:text-paper"
          >
            back to top <span className="inline-block transition-transform group-hover:-translate-y-0.5">↑</span>
          </button>
        </div>
      </div>
    </InView>
  )
}
