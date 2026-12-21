import InView from '../components/InView'
import CasesStack from '../components/CasesStack'
import WebsitesGrid from '../components/WebsitesGrid'
import { wrap, Label } from '../components/Grid12'
import { projects } from '../data/site'

export default function Projects() {
  return (
    <>
      <InView className="pb-[clamp(2.5rem,5vw,4rem)] pt-[calc(6rem+2vw)]">
        <div className={`${wrap} md:grid md:grid-cols-12 md:gap-x-6`}>
          <div className="md:col-span-8">
            <Label accent className="reveal" >Work</Label>
            <h1 className="m-0 mt-[1.1rem] max-w-[16ch] font-display text-[clamp(2.6rem,5.4vw,4.4rem)] font-semibold leading-none tracking-[-.055em]">
              <span className="mask-line"><span>Products I’ve designed,</span></span>{' '}
              <span className="mask-line"><span style={{ '--d': '.08s' }}>and how I got there.</span></span>
            </h1>
            <p className="reveal m-0 mt-[1.3rem] max-w-[52ch] text-[clamp(1.05rem,1.35vw,1.16rem)] leading-[1.62] text-dim" style={{ '--d': '.15s' }}>
              {projects.length} products in depth. Each one opens into the full story: the problem, the decisions, and what changed.
            </p>
          </div>
        </div>

        <div className={wrap}>
          <div className="reveal mt-[clamp(2.4rem,5vw,3.6rem)] flex items-baseline justify-between border-b border-ink pb-3" style={{ '--d': '.2s' }}>
            <Label className="!mb-0 !text-ink">Case studies</Label>
            <span className="font-mono text-[.72rem] text-dim">({String(projects.length).padStart(2, '0')})</span>
          </div>
          <ol className="m-0 list-none p-0">
            {projects.map((pr, i) => (
              <li key={pr.slug} className="reveal border-b border-hairline" style={{ '--d': `${0.25 + i * 0.05}s` }}>
                <a href={`#case-${pr.slug}`} className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-[1.1rem] text-ink no-underline md:grid-cols-12 md:gap-x-6">
                  <span className="font-mono text-xs text-dim md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium tracking-[-.03em] transition-colors group-hover:text-[var(--color-rose)] md:col-span-4 md:col-start-2">
                    {pr.company}
                  </span>
                  <span className="hidden text-[15px] text-dim md:col-span-4 md:col-start-6 md:block">{pr.sector}</span>
                  <span className="text-right font-mono text-[.72rem] text-dim md:col-span-3 md:col-start-10">
                    {pr.years} <span className="ml-2 inline-block transition-transform group-hover:translate-y-0.5">↓</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </InView>

      <section className="px-[clamp(20px,4vw,56px)] pb-[clamp(3rem,7vw,6rem)] pt-[clamp(1rem,3vw,2rem)]">
        <h2 className="sr-only">Case studies</h2>
        <CasesStack projects={projects} numbered />
      </section>

      <WebsitesGrid />
    </>
  )
}
