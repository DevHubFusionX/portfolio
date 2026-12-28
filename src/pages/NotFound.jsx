import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { whatsappUrl, onWhatsAppClick } from '../lib/whatsapp'

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-6 pt-24 pb-16 text-center">
      <div className="max-w-[560px]">
        <p className="font-mono text-xs uppercase tracking-[.24em] text-dim">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold lowercase leading-[.95] tracking-[-.045em]">
          page not found
        </h1>
        <p className="mx-auto mt-4 max-w-[42ch] text-[15.5px] leading-[1.6] text-dim">
          That link may have moved or been retired. Jump back into services, pricing, guides or message me on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to="/">Back home</Button>
          <a
            href={whatsappUrl('general')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsAppClick('404_page', 'general')}
            className="inline-flex items-center gap-2 rounded-full bg-live px-5 py-3 text-[14px] font-semibold leading-none text-white no-underline transition-colors hover:bg-ink"
          >
            WhatsApp me ↗
          </a>
          <Link to="/web-design-lagos" className="rounded-full border border-hairline px-5 py-3 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink">
            Services
          </Link>
          <Link to="/website-prices-nigeria" className="rounded-full border border-hairline px-5 py-3 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink">
            Pricing
          </Link>
          <Link to="/projects" className="rounded-full border border-hairline px-5 py-3 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink">
            Projects
          </Link>
          <Link to="/blog" className="rounded-full border border-hairline px-5 py-3 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink">
            Guides
          </Link>
          <Link to="/contact" className="rounded-full border border-hairline px-5 py-3 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink">
            Contact
          </Link>
        </div>
      </div>
    </section>
  )
}
