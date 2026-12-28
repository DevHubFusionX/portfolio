import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import InView from '../components/InView'
import { wrap, Label, Row, h2, p, Facts } from '../components/Grid12'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { site } from '../data/site'
import { whatsappUrl, onWhatsAppClick, trackCta } from '../lib/whatsapp'

const byId = Object.fromEntries(site.pricing.tiers.map((t) => [t.id, t]))

const exploreLinks = [
  { num: '01', label: 'Business website design', meta: 'Companies & brands across Nigeria', to: '/business-website-design-nigeria' },
  { num: '02', label: 'Web design Lagos', meta: 'Fast mobile-first sites for Lagos businesses', to: '/web-design-lagos' },
  { num: '03', label: 'Booking website Lagos', meta: 'Enquiry site (₦200k) or engine (₦450k)', to: '/booking-website-lagos' },
  { num: '04', label: 'WhatsApp catalogue storefront', meta: 'Custom catalogue + admin & training', to: '/whatsapp-ordering-website-nigeria' },
  { num: '05', label: 'Shortlet website design', meta: 'Apartments, rates & WhatsApp date-check', to: '/shortlet-website-design-nigeria' },
  { num: '06', label: 'Hotel website design Lagos', meta: 'Rooms, amenities & direct reservations', to: '/hotel-website-design-lagos' },
  { num: '07', label: 'Event centre websites', meta: 'Hall specs, galleries & date checks', to: '/event-centre-website-design-nigeria' },
  { num: '08', label: 'Design engineer for agencies', meta: 'White-label Figma-to-React overflow', to: '/design-engineer-for-agencies' },
  { num: '09', label: 'Full-stack web hiring', meta: 'Employers & founders · Web only', to: '/full-stack-developer-for-hire' },
]

function PricingFrame({ tier, index, currency, desktop, isOpen, onToggle, tone = 'panel', delay = '0s', className = '' }) {
  const isInk = tone === 'ink'
  const inner = isInk
    ? 'bg-ink text-paper'
    : tone === 'paper'
      ? 'bg-white text-ink'
      : 'bg-panel text-ink'

  const price = currency === 'usd' ? tier.priceUsd : tier.priceNgn
  const sub = currency === 'usd' ? tier.subUsd : tier.subNgn
  const showDetails = desktop || isOpen
  const detailsId = `tier-details-${tier.id}`

  const actions = (
    <div className={`flex flex-wrap items-center gap-2.5 ${desktop ? 'mt-7 pt-2' : 'mt-4'}`}>
      <a
        href={whatsappUrl(tier.id)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onWhatsAppClick('pricing_tier', `${tier.id}_${currency}`)}
        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-3 text-[13.5px] font-semibold leading-none no-underline transition-colors ${
          isInk
            ? 'bg-paper text-ink hover:bg-rose hover:text-white'
            : 'bg-ink text-white hover:bg-rose'
        }`}
      >
        WhatsApp quote <span aria-hidden="true">↗</span>
      </a>
      <Link
        to="/contact"
        className={`inline-flex items-center justify-center rounded-full border px-4 py-3 text-[13.5px] font-medium leading-none no-underline transition-colors ${
          isInk
            ? 'border-white/20 text-white hover:border-white'
            : 'border-hairline bg-white text-ink hover:border-ink'
        }`}
      >
        Brief
      </Link>
    </div>
  )

  return (
    <article
      className={`reveal group flex rounded-[20px] border border-black/[.07] bg-white p-1.5 shadow-[0_20px_50px_-36px_rgba(23,18,15,.2)] ${className}`}
      style={{ '--d': delay }}
    >
      <div className={`flex w-full flex-col rounded-[14px] p-5 md:p-7 ${inner}`}>
        <div className="flex items-center justify-between gap-3">
          <span className={`font-mono text-[11px] uppercase tracking-[.1em] ${isInk ? 'text-white/55' : 'text-dim'}`}>
            {String(index).padStart(2, '0')} · {tier.timeline}
          </span>
          <span
            aria-hidden="true"
            className={`grid h-9 w-9 place-items-center rounded-full text-[14px] transition-transform duration-300 group-hover:-rotate-45 ${
              isInk ? 'bg-white/10 text-white' : 'bg-ink text-white'
            }`}
          >
            →
          </span>
        </div>

        <h2
          className="m-0 mt-4 font-display text-[clamp(1.4rem,2vw,1.8rem)] font-medium leading-[1.08] tracking-[-.03em] md:mt-5"
          style={{ fontVariationSettings: "'opsz' 48" }}
        >
          {tier.name}
        </h2>

        <div className={`mt-4 border-y py-3.5 md:mt-5 md:py-4 ${isInk ? 'border-white/12' : 'border-hairline'}`}>
          <p className="m-0 font-display text-[clamp(1.85rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-.045em] tabular-nums">
            {price}
          </p>
          <p className={`m-0 mt-1.5 font-mono text-[10.5px] uppercase tracking-[.07em] ${isInk ? 'text-white/55' : 'text-dim'}`}>
            {sub}
          </p>
        </div>

        {!desktop && actions}

        {!desktop && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={detailsId}
            className={`mt-3 -ml-1 inline-flex cursor-pointer items-center gap-1.5 self-start border-0 bg-transparent px-1 py-1.5 font-sans text-[13.5px] font-semibold leading-none transition-colors ${
              isInk ? 'text-white/85 hover:text-white' : 'text-ink hover:text-rose'
            }`}
          >
            {isOpen ? 'Less' : 'More'}
            <span aria-hidden="true" className={`inline-block text-[11px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>▾</span>
          </button>
        )}

        {/* Keep details mounted in DOM for Googlebot Smartphone while collapsing visually on mobile */}
        <div
          id={detailsId}
          className={
            desktop
              ? 'flex flex-1 flex-col'
              : isOpen
                ? 'mt-2 flex flex-1 flex-col border-t pt-3 ' + (isInk ? 'border-white/12' : 'border-hairline')
                : 'hidden'
          }
        >
          <p className={`m-0 text-[14.5px] leading-[1.58] ${desktop ? 'mt-5' : ''} ${isInk ? 'text-white/75' : 'text-[#52525b]'}`}>
            {tier.summary}
          </p>

          <ul className={`m-0 mt-4 flex-1 list-none space-y-2.5 p-0 text-[13.5px] leading-[1.45] md:mt-5 ${isInk ? 'text-white/88' : 'text-ink'}`}>
            {tier.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className={`mt-0.5 font-mono text-[11px] ${isInk ? 'text-rose' : 'text-dim'}`}>—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {desktop && actions}
      </div>
    </article>
  )
}

export default function Pricing() {
  const { pricing } = site
  const desktop = useMediaQuery('(min-width: 768px)')
  const [currency, setCurrency] = useState('ngn')
  const [openIds, setOpenIds] = useState(() => new Set(['business-website']))

  const toggleCard = (id) => setOpenIds((prev) => {
    const next = new Set(prev)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

  useEffect(() => {
    trackCta('price_view', { currency })
  }, [currency])

  const booking = byId['booking']
  const business = byId['business-website']
  const whatsappStore = byId['whatsapp-store']
  const fullStore = byId['full-store']
  const webApp = byId['web-app']
  const agency = byId['agency']
  const agencyOpen = openIds.has('agency')

  return (
    <div style={{ '--accent': 'var(--color-rose)' }}>
      {/* Hero */}
      <InView className="pt-[calc(6.5rem+2vw)]">
        <div className={wrap}>
          <div className="md:grid md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-8">
              <Label accent className="reveal">Website design prices in Nigeria</Label>
              <h1 className="m-0 mt-4 max-w-[17ch] font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.01] tracking-[-.05em]">
                <span className="mask-line"><span>{pricing.heading}</span></span>
              </h1>
              <p className={`reveal ${p}`} style={{ '--d': '.1s' }}>{pricing.intro}</p>
            </div>
            <div className="reveal mt-6 flex flex-wrap gap-3 md:col-span-4 md:mt-0 md:justify-end" style={{ '--d': '.16s' }}>
              <a
                href={whatsappUrl('general', 'Hi Franklin, I saw your Website Prices Nigeria page and I’d like a quote.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onWhatsAppClick('pricing_hero', 'general')}
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-[14.5px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
              >
                <i aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />
                WhatsApp
              </a>
              <Link
                to="/contact"
                onClick={() => trackCta('start_project_click', { location: 'pricing_hero' })}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14.5px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
              >
                Start a project →
              </Link>
            </div>
          </div>

          <Facts
            className="reveal mt-[clamp(2.4rem,4.5vw,3.2rem)]"
            items={[
              { label: 'Deposit', value: '50% to start, 50% before launch' },
              { label: 'Ownership', value: 'Domain, accounts, code & content' },
              { label: 'Quote turnaround', value: 'Fixed quote within 24 hours' },
              { label: 'Focused 1-page', value: currency === 'usd' ? 'From $500' : 'From ₦150,000' },
            ]}
          />

          {/* Currency switcher */}
          <div className="reveal mt-8 flex flex-wrap items-center justify-between gap-4" style={{ '--d': '.12s' }}>
            <div role="tablist" aria-label="Pricing currency" className="inline-flex rounded-full border border-hairline bg-panel p-1">
              {[
                { id: 'ngn', label: 'Nigeria (₦)' },
                { id: 'usd', label: 'International ($)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={currency === tab.id}
                  onClick={() => setCurrency(tab.id)}
                  className={`cursor-pointer rounded-full border-0 px-4 py-2 font-sans text-[13.5px] font-semibold leading-none transition-colors ${
                    currency === tab.id ? 'bg-ink text-white' : 'bg-transparent text-dim hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="m-0 text-[13.5px] text-dim">
              {currency === 'usd' ? pricing.focusedNote.usd : pricing.focusedNote.ngn}
            </p>
          </div>
        </div>
      </InView>

      {/* Row 1: Core websites — Business website first on top & open by default on mobile */}
      <InView className="pt-[clamp(2.2rem,4vw,3rem)]">
        <div className={wrap}>
          <div className="mb-5 flex items-baseline justify-between border-b border-ink pb-3 md:mb-6">
            <Label className="!mb-0 !text-ink">Websites &amp; catalogues</Label>
            <span className="font-mono text-[11px] uppercase tracking-[.08em] text-dim">(01 — 03)</span>
          </div>
          <div className="grid gap-3.5 md:grid-cols-3 md:items-stretch md:gap-5">
            <PricingFrame tier={business} index={1} currency={currency} desktop={desktop} isOpen={openIds.has(business.id)} onToggle={() => toggleCard(business.id)} tone="ink" delay="0s" />
            <PricingFrame tier={booking} index={2} currency={currency} desktop={desktop} isOpen={openIds.has(booking.id)} onToggle={() => toggleCard(booking.id)} tone="panel" delay=".06s" />
            <PricingFrame tier={whatsappStore} index={3} currency={currency} desktop={desktop} isOpen={openIds.has(whatsappStore.id)} onToggle={() => toggleCard(whatsappStore.id)} tone="paper" delay=".12s" />
          </div>
        </div>
      </InView>

      {/* Row 2: Full store + Web app/MVP */}
      <InView className="pt-[clamp(2.4rem,5vw,3.8rem)]">
        <div className={wrap}>
          <div className="mb-5 flex items-baseline justify-between border-b border-ink pb-3 md:mb-6">
            <Label className="!mb-0 !text-ink">Stores &amp; custom web software</Label>
            <span className="font-mono text-[11px] uppercase tracking-[.08em] text-dim">(04 — 05)</span>
          </div>
          <div className="grid gap-3.5 md:grid-cols-12 md:gap-5">
            <PricingFrame tier={fullStore} index={4} currency={currency} desktop={desktop} isOpen={openIds.has(fullStore.id)} onToggle={() => toggleCard(fullStore.id)} tone="paper" delay="0s" className="md:col-span-6" />
            <PricingFrame tier={webApp} index={5} currency={currency} desktop={desktop} isOpen={openIds.has(webApp.id)} onToggle={() => toggleCard(webApp.id)} tone="panel" delay=".08s" className="md:col-span-6" />
          </div>
        </div>
      </InView>

      {/* Row 3: Agency overflow */}
      <InView className="pt-[clamp(2.4rem,5vw,3.8rem)]">
        <div className={wrap}>
          <div className="mb-5 flex items-baseline justify-between border-b border-ink pb-3 md:mb-6">
            <Label className="!mb-0 !text-ink">For agencies &amp; studios</Label>
            <span className="font-mono text-[11px] uppercase tracking-[.08em] text-dim">(06)</span>
          </div>
          <article className="reveal rounded-[20px] border border-black/[.07] bg-white p-1.5 shadow-[0_20px_50px_-36px_rgba(23,18,15,.2)]">
            <div className="grid gap-4 rounded-[14px] bg-ink p-5 text-paper md:grid-cols-12 md:items-center md:gap-6 md:p-8">
              <div className="md:col-span-4">
                <span className="font-mono text-[11px] uppercase tracking-[.1em] text-white/55">06 · {agency.timeline}</span>
                <h2 className="m-0 mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.08] tracking-[-.03em]">
                  {agency.name}
                </h2>
                <p className="m-0 mt-3 font-display text-[clamp(1.85rem,2.5vw,2.25rem)] font-semibold leading-none tracking-[-.04em] tabular-nums">
                  {currency === 'usd' ? agency.priceUsd : agency.priceNgn}
                </p>
                <p className="m-0 mt-1.5 font-mono text-[10.5px] uppercase tracking-[.07em] text-white/55">
                  {currency === 'usd' ? agency.subUsd : agency.subNgn}
                </p>
              </div>

              {!desktop && (
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappUrl(agency.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onWhatsAppClick('pricing_tier', `${agency.id}_${currency}`)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-paper px-5 py-3 text-[13.5px] font-semibold leading-none text-ink no-underline transition-colors hover:bg-rose hover:text-white"
                  >
                    Discuss retainer <span aria-hidden="true">↗</span>
                  </a>
                  <Link
                    to="/design-engineer-for-agencies"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-3 text-[13.5px] font-medium leading-none text-white no-underline transition-colors hover:border-white"
                  >
                    Details
                  </Link>
                </div>
              )}

              {!desktop && (
                <button
                  type="button"
                  onClick={() => toggleCard('agency')}
                  aria-expanded={agencyOpen}
                  aria-controls="tier-details-agency"
                  className="-ml-1 -mt-1 inline-flex cursor-pointer items-center gap-1.5 self-start border-0 bg-transparent px-1 py-1 font-sans text-[13.5px] font-semibold leading-none text-white/85 transition-colors hover:text-white"
                >
                  {agencyOpen ? 'Less' : 'More'}
                  <span aria-hidden="true" className={`inline-block text-[11px] transition-transform duration-200 ${agencyOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>
              )}

              <div
                id="tier-details-agency"
                className={
                  desktop
                    ? 'md:col-span-5'
                    : agencyOpen
                      ? 'border-t border-white/12 pt-3'
                      : 'hidden'
                }
              >
                <p className="m-0 text-[14.5px] leading-[1.58] text-white/75">{agency.summary}</p>
                <ul className="m-0 mt-4 grid list-none gap-2 p-0 text-[13.5px] text-white/88 sm:grid-cols-2">
                  {agency.included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="font-mono text-[11px] text-rose">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {desktop && (
                <div className="flex flex-wrap gap-2.5 md:col-span-3 md:justify-end">
                  <a
                    href={whatsappUrl(agency.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onWhatsAppClick('pricing_tier', `${agency.id}_${currency}`)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-3 text-[13.5px] font-semibold leading-none text-ink no-underline transition-colors hover:bg-rose hover:text-white"
                  >
                    Discuss retainer <span aria-hidden="true">↗</span>
                  </a>
                  <Link
                    to="/design-engineer-for-agencies"
                    className="inline-flex items-center rounded-full border border-white/20 px-4 py-3 text-[13.5px] font-medium leading-none text-white no-underline transition-colors hover:border-white"
                  >
                    Details
                  </Link>
                </div>
              )}
            </div>
          </article>

          <p className="reveal m-0 mt-5 text-[14px] leading-[1.6] text-dim">{pricing.currencyNote} {currency === 'usd' ? pricing.careNote.usd : pricing.careNote.ngn}</p>
        </div>
      </InView>

      {/* Honest guidance strip */}
      <InView className="pt-[clamp(2.8rem,5vw,4rem)]">
        <div className={wrap}>
          <div className="reveal rounded-[20px] border border-hairline bg-panel p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
            <p className="m-0 max-w-[60ch] text-[15.5px] leading-[1.6] text-ink">
              <strong>Not sure which one fits?</strong> Send me your business on WhatsApp and I will tell you the smallest option that solves the problem — even if that means you do not need the bigger package.
            </p>
            <a
              href={whatsappUrl('general', 'Hi Franklin, I’m not sure which website package fits my business yet. Can you help me pick the smallest option?')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsAppClick('pricing_guidance', 'general')}
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold leading-none text-white no-underline transition-colors hover:bg-live md:mt-0"
            >
              Ask on WhatsApp ↗
            </a>
          </div>
        </div>
      </InView>

      {/* Editorial Service Listing — Business websites first */}
      <InView className="pt-[clamp(4.2rem,8vw,6rem)]">
        <div className={wrap}>
          <Row label="Explore by need">
            <h2 className={`reveal ${h2}`}>Pick the build that matches your business</h2>
            <p className={`reveal ${p}`} style={{ '--d': '.06s' }}>
              Whether you run a company, a hospitality venue, a retail store or an agency needing extra hands — start from the page built for your exact goal.
            </p>
            <ol className="reveal m-0 mt-8 list-none border-t border-ink p-0" style={{ '--d': '.1s' }}>
              {exploreLinks.map((item) => (
                <li key={item.to} className="border-b border-hairline">
                  <Link
                    to={item.to}
                    className="group grid grid-cols-[2.4rem_minmax(0,1fr)_auto] items-baseline gap-x-4 px-2 py-4 text-ink no-underline transition-colors hover:bg-panel sm:grid-cols-[3rem_minmax(0,16rem)_1fr_auto] sm:px-3"
                  >
                    <span className="font-mono text-[11px] font-medium text-dim transition-colors group-hover:text-rose">{item.num}</span>
                    <span className="font-display text-[clamp(1.1rem,1.6vw,1.35rem)] font-medium leading-tight tracking-[-.025em] transition-colors group-hover:text-rose">
                      {item.label}
                    </span>
                    <span className="hidden text-[14.5px] text-dim sm:block">{item.meta}</span>
                    <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-hairline text-[13px] transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Row>
        </div>
      </InView>

      {/* Pricing FAQ */}
      <InView className="pb-[clamp(4.5rem,9vw,7rem)] pt-[clamp(4rem,8vw,6rem)]">
        <div className={wrap}>
          <Row label="Pricing FAQ">
            <h2 className={`reveal ${h2}`}>Common questions about cost and ownership</h2>
            <div className="mt-7 border-t border-hairline">
              {pricing.faqs.map((f, i) => (
                <details key={f.q} className="reveal group border-b border-hairline" style={{ '--d': `${i * 0.04}s` }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium leading-[1.35] tracking-[-.015em] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-hairline text-lg leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="m-0 max-w-[62ch] pb-6 pr-12 text-base leading-[1.65] text-[#4b4b53]">{f.a}</p>
                </details>
              ))}
            </div>
          </Row>
        </div>
      </InView>
    </div>
  )
}
