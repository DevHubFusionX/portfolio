import { useState } from 'react'
import InView from './InView'
import { site } from '../data/site'
import { scrollToTarget } from '../lib/smoothScroll'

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
      className="relative scroll-mt-24 overflow-hidden bg-ink px-[clamp(20px,4vw,56px)] pb-9 pt-[clamp(4.5rem,10vw,8rem)] text-paper"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col">
        <div className="reveal flex items-center justify-between gap-4 border-b border-white/10 pb-10">
          <span className="font-mono text-[.7rem] uppercase tracking-[.2em] text-white/50">get in touch</span>
          <span className="inline-flex items-center gap-[.7ch] font-mono text-[.7rem] uppercase tracking-[.14em] text-white/80">
            <i className="pulse-dot h-[7px] w-[7px] rounded-full bg-rose" />
            available for work
          </span>
        </div>

        <p
          className="reveal mt-11 max-w-[17ch] font-display text-[clamp(1.9rem,5vw,3.3rem)] font-semibold lowercase leading-[1.04] tracking-[-.025em]"
          style={{ '--d': '.1s' }}
        >
          Let’s make complex software feel <span className="text-rose">simple</span>.
        </p>

        <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-6" style={{ '--d': '.2s' }}>
          <div className="inline-flex flex-wrap items-center gap-[1.1ch]">
            <a
              href={`mailto:${site.email}`}
              className="font-display text-[clamp(1.4rem,3.4vw,2.2rem)] font-medium leading-none tracking-[-.02em] text-paper no-underline transition-colors hover:text-rose"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className={`cursor-pointer rounded-full border px-[.8em] py-[.45em] font-mono text-[.6rem] uppercase tracking-[.12em] transition-colors ${
                copied
                  ? 'border-rose bg-rose text-ink'
                  : 'border-white/20 text-white/50 hover:border-rose hover:text-rose'
              }`}
            >
              {copied ? 'copied' : 'copy'}
            </button>
          </div>

          <nav aria-label="Elsewhere" className="flex flex-wrap gap-6">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-[.5ch] font-mono text-[.78rem] uppercase tracking-[.09em] text-white/70 no-underline transition-colors hover:text-paper"
              >
                {s.label}
                <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            ))}
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="outline-mark mt-[clamp(2.5rem,7vw,5rem)] select-none whitespace-nowrap font-display text-[clamp(3rem,14vw,10.5rem)] font-bold lowercase leading-[.82] tracking-[-.04em]"
        >
          {site.name}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[.7rem] tracking-[.05em] text-white/50">
          <span>© {new Date().getFullYear()} {site.name.toLowerCase()}</span>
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
