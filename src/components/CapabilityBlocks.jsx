import InView from './InView'
import { site } from '../data/site'

function Block({ title, first, children, d }) {
  return (
    <div className={`relative grid gap-[1.1rem] py-[2.2rem] md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-[clamp(2rem,5vw,4rem)] md:py-[2.6rem] ${first ? '!pt-0' : 'border-t border-hairline'}`}>
      <h3 className="reveal m-0 font-display text-2xl font-bold leading-[1.05] tracking-[-.02em]" style={{ '--d': `${d}s` }}>
        {title}
      </h3>
      <div className="reveal" style={{ '--d': `${d + 0.12}s` }}>{children}</div>
    </div>
  )
}

export default function CapabilityBlocks() {
  return (
    <InView id="work" className="scroll-mt-24 px-[clamp(20px,4vw,56px)] pb-[5.5rem] pt-20">
      <div className="mx-auto max-w-[1240px]">
        <p className="eyebrow-line m-0 mb-[2.6rem] inline-flex items-center gap-[.8ch] font-mono text-[.7rem] uppercase tracking-[.24em] text-dim">
          what i do
        </p>

        <Block title="Tech stack" first d={0.12}>
          <p className="m-0 font-mono text-[13.5px] leading-[1.9] tracking-[.01em] text-ink md:text-[14.5px]">
            {site.techStack.join(' · ')}
          </p>
        </Block>
        <Block title="Capabilities" d={0.22}>
          <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-x-6 p-0">
            {site.capabilities.map((c, k) => (
              <li key={c} className={`py-[.85rem] text-[15px] leading-[1.6] text-dim md:py-4 md:text-base ${k > 1 ? 'border-t border-hairline' : ''}`}>
                {c}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="How I work" d={0.34}>
          <p className="m-0 max-w-[62ch] text-base leading-[1.62] text-dim">{site.howIWork}</p>
        </Block>
        <Block title="Mentoring" d={0.46}>
          <p className="m-0 max-w-[62ch] text-base leading-[1.62] text-dim">{site.mentoringText}</p>
        </Block>
      </div>
    </InView>
  )
}
