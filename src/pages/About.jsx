import { Link } from 'react-router-dom'
import InView from '../components/InView'
import { wrap, Label, Row, h2, p, Facts } from '../components/Grid12'
import { site, projects } from '../data/site'
import { imgProps } from '../lib/img'
import { useResume } from '../components/ResumeModal'

const sec = 'pt-[clamp(4rem,8vw,6.2rem)]'

export default function About() {
  const { about } = site
  const openResume = useResume()
  return (
    <div style={{ '--accent': 'var(--color-rose)' }}>
      {/* Hero: text in columns 1–7, photo in 9–12 */}
      <InView className="pt-[calc(6rem+2vw)]">
        <div className={`${wrap} md:grid md:grid-cols-12 md:items-end md:gap-x-6`}>
          <div className="md:col-span-7">
            <Label accent className="reveal">About</Label>
            <h1 className="mt-[1.1rem] max-w-[14ch] font-display text-[clamp(2.6rem,5.4vw,4.4rem)] font-semibold leading-none tracking-[-.055em]">
              <span className="mask-line"><span>{about.statement}</span></span>
            </h1>
            <p className={`reveal ${p}`} style={{ '--d': '.1s' }}>{about.lead}</p>
            <div className="reveal mt-8 flex flex-wrap items-center gap-5" style={{ '--d': '.2s' }}>
              <span className="inline-flex items-center gap-[.55rem] text-[15px] font-medium leading-none before:h-2 before:w-2 before:rounded-full before:bg-[#2f9e62] before:shadow-[0_0_0_4px_rgba(47,158,98,.15)]">
                {site.status}
              </span>
              <Link to="/#projects" className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-[13px] text-[15px] font-semibold leading-none text-white no-underline transition-colors hover:bg-black">
                See selected work <span aria-hidden="true" className="transition-transform group-hover:translate-y-[3px]">↓</span>
              </Link>
              <a
                href="https://www.linkedin.com/in/anyanwu-franklin-07b1bb272"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-ink/25 pb-0.5 text-[14.5px] font-medium text-ink no-underline transition-colors hover:border-ink"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/DevHubFusionX"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-ink/25 pb-0.5 text-[14.5px] font-medium text-ink no-underline transition-colors hover:border-ink"
              >
                GitHub ↗
              </a>
              <button
                type="button"
                onClick={openResume}
                className="cursor-pointer border-0 border-b border-ink/25 bg-transparent px-0 pb-0.5 font-sans text-[14.5px] font-medium text-ink transition-colors hover:border-ink"
              >
                Resume ↗
              </button>
            </div>
          </div>
          <figure className="reveal relative m-0 mt-10 aspect-[4/5] overflow-hidden rounded-[clamp(1.2rem,2.2vw,1.8rem)] bg-[#e7e7ea] md:col-span-4 md:col-start-9 md:mt-0" style={{ '--d': '.25s' }}>
            {site.aboutPhoto || site.photo ? (
              <img {...imgProps(site.aboutPhoto || site.photo, '(min-width: 768px) 34vw, 100vw')} alt={site.name} className="block h-full w-full object-cover object-[48%_30%]" />
            ) : (
              <span className="absolute inset-0 grid place-items-center font-display text-7xl font-extrabold text-ink/20">{site.initials}</span>
            )}
          </figure>
        </div>

        <div className={wrap}>
          <Facts items={about.facts} className="reveal mt-[clamp(2.6rem,5vw,3.6rem)]" />
        </div>
      </InView>

      {/* Entity summary for humans, search engines & LLMs */}
      <InView className={sec}>
        <div className={wrap}>
          <Row label="Profile & services">
            <h2 className={`reveal ${h2}`}>Franklin Anyanwu — DevHubFusionX</h2>
            <p className={`reveal ${p}`} style={{ '--d': '.06s' }}>
              Lead full-stack web developer and product designer based in Lagos, Nigeria, working remotely worldwide. I focus strictly on fast, custom web products: business websites (from ₦250,000 / $950), booking enquiry sites (from ₦200,000), live booking engines (from ₦450,000), WhatsApp catalogue storefronts (from ₦200,000 / $750), full online stores (from ₦600,000 / $1,800), web apps and MVPs (from ₦1,200,000 / $2,500), and agency overflow (from ₦300,000/month).
            </p>
            <p className={`reveal m-0 mt-4 font-mono text-[12px] leading-[1.8] text-dim`} style={{ '--d': '.1s' }}>
              Stack: {site.techStack.join(' · ')}
            </p>
            <p className="reveal m-0 mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px]" style={{ '--d': '.14s' }}>
              <a href={`mailto:${site.email}`} className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">{site.email}</a>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">{site.phone}</a>
              <Link to="/website-prices-nigeria" className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">Website prices →</Link>
              <a href="https://x.com/DevHubFusionX" target="_blank" rel="noopener noreferrer" className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">X ↗</a>
              <a href="https://tiktok.com/@DevHubFusionX" target="_blank" rel="noopener noreferrer" className="border-b border-ink/25 pb-0.5 font-medium text-ink no-underline hover:border-ink">TikTok ↗</a>
            </p>
          </Row>
        </div>
      </InView>

      {/* Story sections */}
      {about.sections.map((s) => (
        <InView key={s.heading} className={sec}>
          <div className={wrap}>
            <Row label={s.label}>
              <h2 className={`reveal ${h2}`}>{s.heading}</h2>
              {s.paragraphs.map((para, i) => (
                <p key={i} className={`reveal ${p}`} style={{ '--d': `${0.08 + i * 0.06}s` }}>{para}</p>
              ))}
            </Row>
          </div>
        </InView>
      ))}

      {/* Beliefs: number | claim | text + proof link */}
      <InView className={sec}>
        <div className={wrap}>
          <Row label="Where it showed up">
            <h2 className={`reveal ${h2}`}>Four beliefs, and the projects that tested them</h2>
            <p className={`reveal ${p}`} style={{ '--d': '.08s' }}>{about.beliefsIntro}</p>
          </Row>
          <div className="mt-[clamp(1.4rem,3vw,2rem)]">
            {about.beliefs.map((b, i) => {
              const proj = projects.find((x) => x.slug === b.project)
              return (
                <div key={b.claim} className="reveal border-b border-hairline py-[clamp(1.6rem,3.4vw,2.4rem)] md:grid md:grid-cols-12 md:items-start md:gap-x-6" style={{ '--d': `${i * 0.05}s` }}>
                  <Label accent className="md:col-span-3 md:pt-2">{String(i + 1).padStart(2, '0')}</Label>
                  <h3 className="m-0 font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-medium leading-[1.12] tracking-[-.035em] md:col-span-4 md:col-start-4 md:pr-4">
                    {b.claim}
                  </h3>
                  <div className="mt-3 md:col-span-5 md:col-start-8 md:mt-0">
                    <p className="m-0 text-base leading-[1.6] text-[#4b4b53]">{b.text}</p>
                    {proj && (
                      <Link to={`/projects/${proj.slug}`} className="mt-[.9rem] inline-flex w-fit items-baseline gap-2.5 border-b border-hairline pb-[3px] text-ink no-underline transition-colors hover:border-ink">
                        <span className="text-[.92rem] leading-[1.35] text-[#4b4b53]">See it in {proj.company}</span>
                        <i className="text-[.9rem] not-italic text-dim">→</i>
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </InView>

      {/* Experience */}
      <InView className={`${sec} pb-[clamp(4rem,8vw,6.2rem)]`}>
        <div className={wrap}>
          <Row label="Experience">
            <h2 className={`reveal ${h2}`}>Where I’ve done the work</h2>
            <div className="mt-[clamp(1.4rem,3vw,2rem)]">
              {about.timeline.map((t, i) => (
                <div key={t.company + t.dates} className="reveal grid grid-cols-[44px_minmax(0,1fr)] items-start gap-x-[18px] border-b border-hairline py-5 last:border-b-0 sm:grid-cols-[44px_minmax(0,1fr)_auto]" style={{ '--d': `${i * 0.05}s` }}>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-well text-sm font-semibold">{t.company.slice(0, 1)}</span>
                  <div>
                    <h3 className="m-0 text-[1.08rem] font-medium leading-[1.3] tracking-[-.015em]">
                      {t.role} <span className="font-normal text-dim">· {t.company}</span>
                    </h3>
                    {t.text && <p className="m-0 mt-1.5 max-w-[60ch] text-[.97rem] leading-[1.55] text-[#4b4b53]">{t.text}</p>}
                    {t.project && (
                      <Link to={`/projects/${t.project}`} className="mt-2 inline-block text-[.9rem] font-medium leading-none text-[var(--accent)] no-underline hover:underline">
                        Read the case study →
                      </Link>
                    )}
                  </div>
                  <p className="col-start-2 m-0 mt-2 whitespace-nowrap font-mono text-[.72rem] text-dim sm:col-start-auto sm:mt-0 sm:pt-[.3rem] sm:text-right">
                    {t.dates}
                    <span className="sm:mt-[.35rem] sm:block"><span className="sm:hidden"> · </span>{t.place}</span>
                  </p>
                </div>
              ))}
            </div>
          </Row>
        </div>
      </InView>

    </div>
  )
}
