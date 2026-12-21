import InView from './InView'
import { websites } from '../data/site'
import { imgProps } from '../lib/img'

export default function WebsitesGrid() {
  return (
    <InView id="websites" aria-label="Websites" className="px-[clamp(20px,4vw,56px)] pb-[clamp(4rem,8vw,6.5rem)] pt-[clamp(3rem,6vw,5rem)]">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-[clamp(1.8rem,3.4vw,2.6rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2
            className="m-0 font-display text-[clamp(44px,5.4vw,84px)] font-extrabold leading-[.9] tracking-[-.055em]"
            style={{ fontVariationSettings: "'opsz' 96" }}
          >
            <span className="mask-line"><span>Websites</span></span>
            <span className="ml-[.35em] mt-[.18em] inline-block align-top font-sans text-[clamp(13px,1.1vw,16px)] font-medium tracking-normal text-dim">
              ({String(websites.length).padStart(2, '0')})
            </span>
          </h2>
          <p className="reveal m-0 max-w-[32ch] text-base leading-[1.45] text-dim" style={{ '--d': '.15s' }}>
            The same work, open in a new tab. The case studies above are where the decisions are.
          </p>
        </div>

        <div className="grid gap-x-[clamp(18px,2.2vw,30px)] gap-y-[clamp(26px,3vw,44px)] sm:grid-cols-2">
          {websites.map((w, i) => (
            <a
              key={w.name}
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${w.name} in a new tab`}
              className="reveal group block rounded-2xl text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              style={{ '--d': `${(i % 2) * 0.08}s` }}
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[14px]" style={{ background: w.base }}>
                {w.image ? (
                  // The whole screenshot (16:10) sits framed inside the card, nothing cropped
                  <span className="absolute inset-0 flex items-center justify-center p-[6%]">
                    <img
                      {...imgProps(w.image, '(min-width: 768px) 45vw, 100vw')}
                      alt={`${w.name} website`}
                      loading="lazy"
                      className="block h-auto max-h-full w-full rounded-[clamp(6px,.8vw,10px)] object-contain shadow-[0_30px_60px_-30px_rgba(0,0,0,.75)] ring-1 ring-white/10 transition-transform duration-[900ms] ease-settle group-hover:scale-[1.025]"
                    />
                  </span>
                ) : (
                  <span className="absolute inset-0 flex items-end justify-center gap-[4%] px-[8%] transition-transform duration-[900ms] ease-settle group-hover:scale-[1.025]">
                    {[0, 1].map((k) => (
                      <span key={k} className={`block w-[44%] rounded-t-lg bg-white/90 p-[4%] ${k ? 'h-[70%]' : 'h-[80%]'}`}>
                        <i className="block h-1.5 w-1/4 rounded bg-black/15" />
                        <i className="mt-[12%] block h-3 w-3/4 rounded bg-black/25" />
                        <i className="mt-1.5 block h-3 w-1/2 rounded bg-black/25" />
                        <i className="mt-[10%] block h-4 w-2/5 rounded-full bg-black/80" />
                        <i className="mt-[12%] block h-[30%] rounded-md bg-black/[.06]" />
                      </span>
                    ))}
                  </span>
                )}
              </span>
              <span className="mt-4 flex items-center justify-between gap-3">
                <b className="text-[15.5px] font-semibold leading-tight">{w.name}</b>
                <span
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[10.5px] uppercase leading-none tracking-[.1em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-current ${
                    w.status === 'live' ? 'text-live' : 'text-[#a8742a]'
                  }`}
                >
                  {w.status === 'live' ? 'Live' : w.status === 'preview' ? 'Preview' : 'In progress'}
                </span>
              </span>
              <span className="mt-[5px] block text-sm leading-[1.4] text-[#8b8b93]">{w.kind}</span>
            </a>
          ))}
        </div>
      </div>
    </InView>
  )
}
