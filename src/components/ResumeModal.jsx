import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site, projects } from '../data/site'
import { lockScroll } from '../lib/smoothScroll'

/**
 * Resume shown in a modal. Any component can open it with:
 *   const openResume = useResume();  <button onClick={openResume}>Resume</button>
 */
const ResumeCtx = createContext(() => {})
export const useResume = () => useContext(ResumeCtx)

export function ResumeProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openResume = useCallback((e) => {
    e?.preventDefault?.()
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  return (
    <ResumeCtx.Provider value={openResume}>
      {children}
      <ResumeModal open={open} onClose={close} />
    </ResumeCtx.Provider>
  )
}

const serif = "font-['Merriweather',Georgia,serif]"
const sans = "font-['Open_Sans',system-ui,sans-serif]"
const heading = `m-0 mt-7 font-['Open_Sans',sans-serif] text-[12px] font-bold uppercase tracking-[.12em] text-[#1f73c4]`
const link = 'text-[#1f63c4] no-underline hover:underline'

// The resume's own typefaces are only fetched the first time it opens
function loadResumeFonts() {
  if (document.getElementById('resume-fonts')) return
  const l = document.createElement('link')
  l.id = 'resume-fonts'
  l.rel = 'stylesheet'
  l.href = 'https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400&family=Open+Sans:wght@400;600;700&display=swap'
  document.head.appendChild(l)
}

// Saved as e.g. "Franklin-Anyanwu-Resume.pdf" (the file is built with `npm run resume`)
const pdfName = `${site.name.trim().replace(/\s+/g, '-')}-Resume.pdf`

function ResumeModal({ open, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)

  // Lock page scroll, close on Escape, move focus in and back out
  useEffect(() => {
    if (!open) return
    loadResumeFonts()
    const before = document.activeElement
    const unlock = lockScroll()
    panelRef.current?.scrollTo(0, 0)
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      unlock()
      window.removeEventListener('keydown', onKey)
      before?.focus?.({ preventScroll: true })
    }
  }, [open, onClose])

  const r = site.resume
  const domain = site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div
      className={`fixed inset-0 z-[100] transition-[opacity,visibility] duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[rgba(17,17,19,.55)] backdrop-blur-[3px]" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        className={`absolute inset-x-2 bottom-2 top-2 mx-auto max-w-[820px] overflow-hidden rounded-[16px] bg-white shadow-[0_40px_120px_-30px_rgba(0,0,0,.5)] transition-transform duration-500 ease-settle md:inset-x-6 md:bottom-[5vh] md:top-[5vh] ${
          open ? 'translate-y-0' : 'translate-y-6'
        }`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close resume"
          tabIndex={open ? 0 : -1}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-hairline bg-white text-[19px] leading-none text-ink transition-colors hover:border-ink md:right-5 md:top-5"
        >
          ×
        </button>

        <div ref={panelRef} data-lenis-prevent className={`h-full overflow-y-auto overscroll-contain ${sans} text-[#2b2b2e]`}>
          <div className="px-5 pb-10 pt-12 md:px-12 md:pb-12 md:pt-12">
            {/* Header */}
            <h2 id="resume-title" className={`m-0 pr-14 ${serif} text-[clamp(28px,3.6vw,36px)] font-bold leading-[1.1] tracking-[-.01em] text-black`}>
              {site.name}
            </h2>
            <p className="m-0 mt-2.5 text-[15.5px] text-[#3a3a3e]">{r.headline}</p>
            <p className="m-0 mt-3 text-[14px] leading-[1.7] text-[#55555a]">
              <a className={link} href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
              {site.phone && <> · <a className="text-inherit no-underline" href={`tel:${site.phone.replace(/\s/g, '')}`} tabIndex={open ? 0 : -1}>{site.phone}</a></>}
              <br />
              <a className={link} href={site.url} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{domain}</a>
              {r.github && <> · <a className={link} href={r.github.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{r.github.label}</a></>}
              {r.linkedin && <> · <a className={link} href={r.linkedin.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{r.linkedin.label}</a></>}
              {' · '}{site.location}
            </p>
            {site.resumeUrl && <a
              href={site.resumeUrl}
              download={pdfName}
              type="application/pdf"
              tabIndex={open ? 0 : -1}
              className="mt-4 inline-flex rounded-full bg-[#141416] px-4 py-2.5 text-[14px] font-semibold leading-none text-white no-underline transition-colors hover:bg-rose"
            >
              Download PDF
            </a>}

            <hr className="my-5 border-0 border-t border-[#dcdcdf]" />

            <p className="m-0 text-[15px] leading-[1.65]">{r.summary}</p>

            {/* Experience */}
            <h3 className={heading}>Experience</h3>
            {r.experience.map((job) => (
              <div key={job.company + job.dates} className="mt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className={`m-0 ${serif} text-[16px] leading-snug text-black`}>
                    <JobName job={job} open={open} onClose={onClose} />
                    , <em>{job.role}</em>
                  </p>
                  <span className="text-[13px] text-[#55555a]">{job.dates}</span>
                </div>
                {job.meta && <p className="m-0 mt-1 text-[13px] leading-[1.55] text-[#707075]">{job.meta}</p>}
                <ul className="m-0 mt-1.5 list-disc pl-6 marker:text-[#9a9aa0]">
                  {job.bullets.map((b) => (
                    <li key={b} className="mt-1 pl-1 text-[14.5px] leading-[1.6]">{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Mentoring */}
            {r.mentoring && (
              <>
                <h3 className={heading}>Mentoring</h3>
                <p className="m-0 mt-3 text-[14.5px] leading-[1.65]">{r.mentoring}</p>
              </>
            )}

            {/* Skills */}
            <h3 className={heading}>Skills</h3>
            {r.skills.map((s) => (
              <p key={s.label} className="m-0 mt-2 text-[14.5px] leading-[1.65]">
                <strong className="font-semibold text-black">{s.label}:</strong> {s.text}
              </p>
            ))}

            {/* Languages */}
            <h3 className={heading}>Languages</h3>
            <p className="m-0 mt-3 text-[14.5px]">{r.languages}</p>

            {site.resumeUrl && <a
              href={site.resumeUrl}
              download={pdfName}
              type="application/pdf"
              tabIndex={open ? 0 : -1}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#1b1b1e] px-6 py-4 font-mono text-[13px] uppercase tracking-[.08em] text-white no-underline transition-colors hover:bg-rose"
            >
              Download PDF <span aria-hidden="true">↓</span>
            </a>}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Company name opens its case study; the domain opens the live site. */
function JobName({ job, open, onClose }) {
  const proj = projects.find((p) => p.company === job.company)
  const live = proj?.href || (job.domain ? `https://${job.domain}` : null)
  const tab = open ? 0 : -1
  return (
    <>
      {proj ? (
        <Link
          to={`/projects/${proj.slug}`}
          onClick={onClose}
          tabIndex={tab}
          title={`Read the ${job.company} case study`}
          className="font-bold text-inherit underline decoration-transparent decoration-1 underline-offset-[3px] transition-colors hover:decoration-current"
        >
          {job.company}
        </Link>
      ) : (
        <strong className="font-bold">{job.company}</strong>
      )}
      {job.domain && (
        <>
          {' ('}
          {live ? (
            <a href={live} target="_blank" rel="noopener noreferrer" tabIndex={tab} title={`Open ${job.domain}`} className={link}>
              {job.domain}
            </a>
          ) : (
            <span className="text-[#77777c]">{job.domain}</span>
          )}
          {')'}
        </>
      )}
    </>
  )
}
