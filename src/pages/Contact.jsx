import { useState } from 'react'
import { Link } from 'react-router-dom'
import InView from '../components/InView'
import { wrap, Label, Row, h2, p } from '../components/Grid12'
import { useResume } from '../components/ResumeModal'
import { site } from '../data/site'
import { whatsappUrl, onWhatsAppClick, trackCta } from '../lib/whatsapp'

const c = site.contact
const resumePdfName = `${site.name.trim().replace(/\s+/g, '-')}-Resume.pdf`

export default function Contact() {
  const openResume = useResume()
  return (
    <div style={{ '--accent': 'var(--color-rose)' }}>
      {/* Intro + form */}
      <InView className="pt-[calc(6rem+2vw)]">
        <div className={`${wrap} md:grid md:grid-cols-12 md:gap-x-6`}>
          <div className="md:col-span-5">
            <Label accent className="reveal">Work with me</Label>
            <h1 className="mt-[1.1rem] max-w-[16ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-.05em]">
              <span className="mask-line"><span>{c.heading}</span></span>
            </h1>
            <p className={`reveal ${p}`} style={{ '--d': '.1s' }}>{c.intro}</p>

            <div className="reveal mt-8 grid gap-3 text-[15px]" style={{ '--d': '.15s' }}>
              <span className="inline-flex items-center gap-[.55rem] font-medium before:h-2 before:w-2 before:rounded-full before:bg-[#2f9e62] before:shadow-[0_0_0_4px_rgba(47,158,98,.15)]">
                {site.status}
              </span>
              <p className="m-0 text-dim">
                Prefer to chat? I reply within 24 hours on WhatsApp or at{' '}
                <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {site.email}
                </a>
                .
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl('general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onWhatsAppClick('contact_hero', 'general')}
                  className="inline-flex items-center gap-2 rounded-full bg-live px-4 py-2.5 text-[14px] font-semibold leading-none text-white no-underline transition-colors hover:bg-ink"
                >
                  Chat on WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <Link
                  to="/website-prices-nigeria"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2.5 text-[14px] font-medium leading-none text-ink no-underline transition-colors hover:border-ink"
                >
                  See pricing <span aria-hidden="true">→</span>
                </Link>
              </div>

              {site.resumeUrl && (
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={site.resumeUrl}
                    download={resumePdfName}
                    type="application/pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2.5 text-[14px] font-medium leading-none text-ink no-underline transition-colors hover:border-ink"
                  >
                    Download resume (PDF)
                    <span aria-hidden="true">↓</span>
                  </a>
                  <button
                    type="button"
                    onClick={openResume}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2.5 text-[14px] font-medium leading-none text-ink transition-colors hover:border-ink"
                  >
                    View resume
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="reveal mt-10 md:col-span-6 md:col-start-7 md:mt-0" style={{ '--d': '.2s' }}>
            <BriefForm />
          </div>
        </div>
      </InView>

      {/* How it works */}
      <InView className="pt-[clamp(4.5rem,9vw,7rem)]">
        <div className={wrap}>
          <Row label="How it works">
            <h2 className={`reveal ${h2}`}>From first message to launch, in five steps</h2>
          </Row>
          <ol className="m-0 mt-[clamp(1.4rem,3vw,2rem)] list-none p-0">
            {c.steps.map((s, i) => (
              <li key={s.title} className="reveal border-b border-hairline py-[clamp(1.2rem,2.6vw,1.8rem)] md:grid md:grid-cols-12 md:items-baseline md:gap-x-6" style={{ '--d': `${i * 0.05}s` }}>
                <Label accent className="md:col-span-3">{String(i + 1).padStart(2, '0')}</Label>
                <h3 className="m-0 font-display text-[clamp(1.25rem,1.9vw,1.6rem)] font-medium leading-[1.15] tracking-[-.03em] md:col-span-3 md:col-start-4">{s.title}</h3>
                <p className="m-0 mt-2 text-base leading-[1.6] text-[#4b4b53] md:col-span-6 md:col-start-7 md:mt-0">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </InView>

      {/* Timelines */}
      <InView className="pt-[clamp(4.5rem,9vw,7rem)]">
        <div className={wrap}>
          <Row label="Timelines">
            <h2 className={`reveal ${h2}`}>How long projects usually take</h2>
            <dl className="reveal m-0 mt-[clamp(1.4rem,3vw,2rem)] grid grid-cols-2 border-y border-hairline md:grid-cols-4" style={{ '--d': '.08s' }}>
              {c.durations.map((d, i) => (
                <div key={d.label} className={`py-5 pr-4 ${i % 2 ? 'border-l border-hairline pl-5' : ''} ${i > 1 ? 'border-t border-hairline md:border-t-0' : ''} ${i === 2 ? 'md:border-l md:pl-5' : ''}`}>
                  <dt className="font-mono text-[.68rem] uppercase tracking-[.08em] text-dim">{d.label}</dt>
                  <dd className="m-0 mt-2 font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold tracking-[-.03em]">{d.value}</dd>
                </div>
              ))}
            </dl>
          </Row>
        </div>
      </InView>

      {/* FAQ */}
      <InView className="pb-[clamp(4.5rem,9vw,7rem)] pt-[clamp(4.5rem,9vw,7rem)]">
        <div className={wrap}>
          <Row label="Questions">
            <h2 className={`reveal ${h2}`}>Frequently asked questions</h2>
            <div className="mt-[clamp(1.2rem,2.6vw,1.8rem)] border-t border-hairline">
              {c.faqs.map((f, i) => (
                <details key={f.q} className="reveal group border-b border-hairline" style={{ '--d': `${i * 0.04}s` }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.08rem] font-medium leading-[1.35] tracking-[-.015em] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-hairline text-lg leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="m-0 max-w-[62ch] pb-6 pr-12 text-base leading-[1.65] text-[#4b4b53]">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="reveal m-0 mt-8 text-dim">
              Want to see the work first?{' '}
              <Link to="/projects" className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Browse the case studies →</Link>
            </p>
          </Row>
        </div>
      </InView>
    </div>
  )
}

/* ─────────── Project brief form ─────────── */

const field =
  'mt-2 block w-full rounded-xl border border-hairline bg-white px-4 py-3 font-sans text-[15px] text-ink outline-none transition-colors placeholder:text-[#a1a1aa] focus:border-ink'
const labelCls = 'block text-[13.5px] font-medium text-ink'

function Chips({ name, options, value, onChange }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2" role="radiogroup">
      {options.map((o) => (
        <label key={o} className={`cursor-pointer rounded-full border px-3.5 py-2 text-[13.5px] leading-none transition-colors ${value === o ? 'border-ink bg-ink text-white' : 'border-hairline bg-white text-ink hover:border-ink'}`}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
          {o}
        </label>
      ))}
    </div>
  )
}

function BriefForm() {
  const [type, setType] = useState('')
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [state, setState] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return // spam bots fill hidden fields
    const brief = {
      name: data.name,
      email: data.email,
      phone: data.phone || '—',
      company: data.company || '—',
      project_type: type || '—',
      budget: budget || '—',
      timeline: timeline || '—',
      message: data.message,
    }

    // No form service set up yet: open the visitor's email app with the brief written out
    if (!c.web3formsKey) {
      const body = Object.entries(brief).map(([k, v]) => `${k.replace('_', ' ')}: ${v}`).join('\n')
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project brief from ${brief.name}`)}&body=${encodeURIComponent(body)}`
      return
    }

    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: c.web3formsKey,
          subject: `New project brief from ${brief.name}`,
          from_name: 'Portfolio — Work with me',
          replyto: brief.email,
          ...brief,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === false) throw new Error(json.message || 'Failed')
      trackCta('form_submit', { project_type: brief.project_type, budget: brief.budget })
      setState('sent')
      form.reset(); setType(''); setBudget(''); setTimeline('')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="rounded-[clamp(1.2rem,2.2vw,1.6rem)] bg-well p-[clamp(1.6rem,3.4vw,2.6rem)]" role="status">
        <p className="m-0 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.1] tracking-[-.04em]">Thanks, your brief is in.</p>
        <p className="m-0 mt-3 text-base leading-[1.6] text-[#4b4b53]">I’ll read it and reply by email within 24 hours. If it’s urgent, message me on WhatsApp.</p>
        <a href={whatsappUrl('general')} target="_blank" rel="noopener noreferrer" onClick={onWhatsAppClick('contact_sent', 'general')} className="mt-6 inline-flex rounded-full bg-live px-5 py-3 text-[14px] font-semibold text-white no-underline hover:bg-ink">
          WhatsApp me ↗
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[clamp(1.2rem,2.2vw,1.6rem)] bg-well p-[clamp(1.25rem,3vw,2.2rem)]" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelCls}>Your name<input name="name" required autoComplete="name" className={field} placeholder="Ada Okafor" /></label>
        <label className={labelCls}>Email<input name="email" type="email" required autoComplete="email" className={field} placeholder="ada@company.com" /></label>
        <label className={labelCls}>WhatsApp or phone <span className="font-normal text-dim">(optional)</span><input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+234 …" /></label>
        <label className={labelCls}>Company <span className="font-normal text-dim">(optional)</span><input name="company" autoComplete="organization" className={field} placeholder="Company or project name" /></label>
      </div>

      <fieldset className="m-0 mt-6 border-0 p-0">
        <legend className={labelCls}>What do you need?</legend>
        <Chips name="type" options={c.projectTypes} value={type} onChange={setType} />
      </fieldset>
      <fieldset className="m-0 mt-6 border-0 p-0">
        <legend className={labelCls}>Budget</legend>
        <Chips name="budget" options={c.budgets} value={budget} onChange={setBudget} />
      </fieldset>
      <fieldset className="m-0 mt-6 border-0 p-0">
        <legend className={labelCls}>When do you want to launch?</legend>
        <Chips name="timeline" options={c.timelines} value={timeline} onChange={setTimeline} />
      </fieldset>

      <label className={`${labelCls} mt-6`}>
        Tell me about the project
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="What does your business do, who is the site for, and what should it help you achieve?" />
      </label>

      {/* Honeypot: hidden from people, filled by bots */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-ink px-6 py-3.5 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-rose disabled:cursor-wait disabled:opacity-70"
        >
          {state === 'sending' ? 'Sending…' : 'Send project brief'} <span aria-hidden="true">→</span>
        </button>
        <a
          href={whatsappUrl('general')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsAppClick('contact_form', 'general')}
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3.5 text-[14.5px] font-semibold leading-none text-ink no-underline transition-colors hover:border-live hover:text-live"
        >
          <i aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />
          WhatsApp instead
        </a>
        <span className="w-full text-[13px] text-dim sm:w-auto">I reply within 24 hours.</span>
      </div>
      {state === 'error' && (
        <p className="m-0 mt-4 text-[14px] text-rose-ink" role="alert">
          Something went wrong sending the form. Please email{' '}
          <a href={`mailto:${site.email}`} className="text-inherit underline">{site.email}</a> or{' '}
          <a href={whatsappUrl('general')} target="_blank" rel="noopener noreferrer" onClick={onWhatsAppClick('contact_error', 'general')} className="text-inherit underline">WhatsApp me</a>.
        </p>
      )}
    </form>
  )
}
