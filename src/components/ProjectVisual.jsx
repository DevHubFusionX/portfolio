import { imgProps } from '../lib/img'

// Dark coloured panel with a soft glow and a screenshot floating inside.
// If no image is set, shows a placeholder mock-up (desktop or phone).
export default function ProjectVisual({ project, className = '', priority = false }) {
  const { base, glow, image, device = 'desktop', company } = project
  return (
    <div
      className={`glow-panel ${className}`}
      style={{ '--base': base, '--glow': glow }}
    >
      {image ? (
        <img
          {...imgProps(image, device === 'phone' ? '(min-width: 768px) 30vw, 60vw' : '(min-width: 768px) 60vw, 100vw')}
          alt={`${company} product screens`}
          {...(priority ? { fetchPriority: 'high' } : { loading: 'lazy' })}
          className={`absolute max-w-none transition-transform duration-[900ms] ease-settle ${
            device === 'phone'
              ? 'left-1/2 top-[9%] h-[112%] w-auto -translate-x-1/2 group-hover:-translate-y-[1.5%]'
              : 'left-[6%] top-[6%] h-auto w-[104%] group-hover:-translate-x-[1%] group-hover:-translate-y-[1%]'
          }`}
        />
      ) : device === 'phone' ? (
        <PhoneMock />
      ) : (
        <DesktopMock />
      )}
    </div>
  )
}

function DesktopMock() {
  return (
    <div className="absolute left-[7%] top-[9%] w-[100%] rounded-tl-xl bg-white/95 shadow-2xl transition-transform duration-[900ms] ease-settle group-hover:-translate-x-[1%] group-hover:-translate-y-[1%]">
      <div className="flex gap-1.5 border-b border-black/5 px-4 py-3">
        <i className="h-2 w-2 rounded-full bg-black/15" />
        <i className="h-2 w-2 rounded-full bg-black/15" />
        <i className="h-2 w-2 rounded-full bg-black/15" />
      </div>
      <div className="flex gap-4 p-4">
        <div className="hidden w-[18%] flex-col gap-2 sm:flex">
          {[60, 80, 70, 50, 75].map((w, i) => (
            <i key={i} className="h-2 rounded bg-black/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="flex-1">
          <i className="block h-3 w-1/3 rounded bg-black/20" />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 rounded-lg bg-black/[.05] p-2">
                <i className="block h-2 w-1/2 rounded bg-black/15" />
                <i className="mt-2 block h-3 w-2/3 rounded bg-black/25" />
              </div>
            ))}
          </div>
          <div className="mt-3 h-28 rounded-lg bg-black/[.04]" />
          <div className="mt-3 space-y-2">
            {[90, 75, 85].map((w, i) => (
              <i key={i} className="block h-2 rounded bg-black/10" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function PhoneMock() {
  return (
    <div className="absolute left-1/2 top-[10%] h-[105%] w-[38%] min-w-[150px] -translate-x-1/2 rounded-[28px] border-[6px] border-black/80 bg-white/95 p-3 shadow-2xl transition-transform duration-[900ms] ease-settle group-hover:-translate-y-[1.5%]">
      <i className="mx-auto block h-1.5 w-12 rounded-full bg-black/20" />
      <i className="mt-4 block h-3 w-1/2 rounded bg-black/25" />
      <div className="mt-3 h-24 rounded-xl bg-black/[.06]" />
      <div className="mt-3 space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg bg-black/[.04] p-2">
            <i className="h-6 w-6 flex-none rounded-md bg-black/15" />
            <div className="flex-1 space-y-1.5">
              <i className="block h-2 w-3/4 rounded bg-black/20" />
              <i className="block h-2 w-1/2 rounded bg-black/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
