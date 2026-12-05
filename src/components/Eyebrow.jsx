export default function Eyebrow({ children, className = '', light = false }) {
  return (
    <p
      className={`eyebrow-line inline-flex items-center gap-[.8ch] font-mono text-[.7rem] uppercase tracking-[.24em] ${
        light ? 'text-white/50' : 'text-dim'
      } ${className}`}
    >
      {children}
    </p>
  )
}
