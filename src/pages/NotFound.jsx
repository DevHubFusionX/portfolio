import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[.24em] text-dim">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold lowercase tracking-[-.045em]">page not found</h1>
        <div className="mt-8"><Button to="/">Back home</Button></div>
      </div>
    </section>
  )
}
