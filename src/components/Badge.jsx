import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { imgProps } from '../lib/img'

/**
 * ID badge on a retractable lanyard.
 * - Drag the card anywhere (down, sideways, around): it follows the cursor and the
 *   strap stretches to it.
 * - Let go: the reel pulls it back up and it swings to rest.
 * - Drag it to the left: it turns over and shows a QR code on the back. Let go past
 *   halfway and it stays turned; drag left again to turn it back.
 *
 * Props: `strap` = resting lanyard length (px), `width` = card width (px).
 */
const REST_TILT = -2.4 // resting tilt in degrees
const ANCHOR_SPREAD = 13 // half-distance between the two strands at the top
const TOP_DEFAULT = -60 // strands start above the visible area
const FLIP_DIST = 150 // how far left (px) you drag to turn the card all the way over

export default function Badge({ strap = 150, width = 280, className = '', top = TOP_DEFAULT, fade = false, noStrap = false, scale = 1, tilt = REST_TILT, origin = '50% 0' }) {
  const TOP = top
  const rest = tilt
  const cardRef = useRef(null)
  const pathL = useRef(null)
  const pathR = useRef(null)
  const s = useRef({
    x: 0, y: noStrap ? -36 : -strap * 0.6, // offset from the resting spot
    vx: 0, vy: 0,
    a: 6, va: 0, // card rotation
    f: 0, vf: 0, side: 0, // flip angle (deg), its speed, and the side it rests on (0 front, 180 back)
    drag: false, gx: 0, gy: 0, // grab point inside the card
    hist: [], // recent pointer samples for the release fling
  })

  const wakeRef = useRef(() => {})

  useEffect(() => {
    const st = s.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { st.x = 0; st.y = 0; st.a = rest }

    let raf = 0
    let prev = performance.now()
    const startLoop = () => {
      if (raf) return
      prev = performance.now()
      raf = requestAnimationFrame(tick)
    }
    wakeRef.current = startLoop

    const tick = (now) => {
      raf = 0
      // Hold still behind the loading screen, then drop in once it lifts
      const waiting = document.documentElement.classList.contains('is-loading')
      const dt = waiting ? 0 : Math.min((now - prev) / 1000, 0.032)
      prev = now

      if (!st.drag && !reduce) {
        // Reel spring pulls the card back to rest
        const k = 70, c = 9
        st.vx += (-k * st.x - c * st.vx) * dt
        st.vy += (-k * st.y - c * st.vy) * dt
        st.x += st.vx * dt
        st.y += st.vy * dt
      }

      // Card tilts along the strap direction, plus a swing from sideways speed
      const len = Math.max(strap + st.y - TOP, 40)
      const strapAngle = (Math.atan2(-st.x, len) * 180) / Math.PI
      const target = rest + strapAngle * 0.9 - st.vx * 0.025
      if (!reduce) {
        st.va += (-(st.a - target) * 120 - st.va * 11) * dt
        st.a += st.va * dt
      }

      // Turn over while dragged left; otherwise settle on the chosen side
      const turn = st.drag ? Math.min(Math.max(-st.x / FLIP_DIST, 0), 1) : 0
      const fTarget = st.side + turn * 180
      if (reduce) st.f = fTarget
      else {
        st.vf += (-(st.f - fTarget) * 110 - st.vf * 14) * dt
        st.f += st.vf * dt
      }
      if (!st.drag && st.side >= 360 && Math.abs(st.f - st.side) < 1) { st.side -= 360; st.f -= 360 }

      // Settle completely when nearly still
      let settled = false
      if (
        !st.drag &&
        !waiting &&
        Math.abs(st.x) + Math.abs(st.y) < 0.05 &&
        Math.abs(st.vx) + Math.abs(st.vy) < 0.05 &&
        Math.abs(st.a - target) < 0.04 &&
        Math.abs(st.va) < 0.05 &&
        Math.abs(st.f - fTarget) < 0.05 &&
        Math.abs(st.vf) < 0.05
      ) {
        st.x = 0; st.y = 0; st.vx = 0; st.vy = 0
        st.a = target; st.va = 0
        st.f = fTarget; st.vf = 0
        settled = true
      }

      // Draw: card hangs from its clasp at (x, strap + y)
      const cx = st.x
      const cy = strap + st.y
      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1400px) translate(${cx}px, ${st.y}px) rotate(${st.a}deg) rotateY(${-st.f}deg)`
        cardRef.current.style.setProperty('--sheen', String(0.45 + Math.min(Math.abs(st.a - rest) / 30, 0.4)))
      }
      pathL.current?.setAttribute('d', `M ${-ANCHOR_SPREAD} ${TOP} L ${cx - 4} ${cy + 6}`)
      pathR.current?.setAttribute('d', `M ${ANCHOR_SPREAD} ${TOP} L ${cx + 4} ${cy + 6}`)

      // Sleep RAF once physics settle (unless still waiting for loader); wakes on pointer drag
      if (waiting || !settled) {
        raf = requestAnimationFrame(tick)
      }
    }

    startLoop()
    window.addEventListener('site:ready', startLoop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('site:ready', startLoop)
    }
  }, [strap, TOP, rest])

  // Pointer position relative to the anchor (top centre of the component)
  const local = (e) => {
    const r = cardRef.current.parentElement.getBoundingClientRect()
    return { x: (e.clientX - (r.left + r.width / 2)) / scale, y: (e.clientY - r.top) / scale }
  }

  const onDown = (e) => {
    const st = s.current
    const p = local(e)
    st.drag = true
    st.gx = p.x - st.x
    st.gy = p.y - (strap + st.y)
    st.hist = [{ ...p, t: performance.now() }]
    st.down = { x: p.x, y: p.y, t: performance.now(), target: e.target }
    st.vx = st.vy = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    wakeRef.current()
  }
  const onMove = (e) => {
    const st = s.current
    if (!st.drag) return
    const p = local(e)
    st.x = p.x - st.gx
    // can be pulled down freely; only a little above the rest point
    st.y = Math.max(p.y - st.gy - strap, noStrap ? -40 : -strap * 0.55)
    st.hist.push({ ...p, t: performance.now() })
    if (st.hist.length > 5) st.hist.shift()
  }
  const onUp = (e) => {
    const st = s.current
    if (!st.drag) return
    st.drag = false
    // A quick tap on the QR (back showing) opens WhatsApp. Phones can't scan their own screen.
    const d = st.down
    if (e?.type === 'pointerup' && d && back && d.target?.closest?.('[data-qr-link]')) {
      const p = local(e)
      if (Math.hypot(p.x - d.x, p.y - d.y) < 8 && performance.now() - d.t < 450) {
        window.open(qrUrl, '_blank', 'noopener,noreferrer')
      }
    }
    // Past halfway: stay on the other side
    if (-st.x / FLIP_DIST > 0.5) {
      st.side += 180
      setBack(st.side % 360 !== 0)
    }
    const h = st.hist
    if (h.length > 1) {
      const a = h[0], b = h[h.length - 1]
      const dt = Math.max((b.t - a.t) / 1000, 0.016)
      st.vx = Math.max(-1800, Math.min(1800, (b.x - a.x) / dt))
      st.vy = Math.max(-1800, Math.min(1800, (b.y - a.y) / dt))
    }
  }

  const [back, setBack] = useState(false)
  const [qr, setQr] = useState('')
  const wa = site.whatsapp
  const qrUrl = wa
    ? `https://wa.me/${wa.number}?text=${encodeURIComponent(wa.message)}`
    : site.url || (typeof window !== 'undefined' ? window.location.origin : '')
  useEffect(() => {
    let alive = true
    import('qrcode').then(({ default: QRCode }) =>
      QRCode.toString(qrUrl, { type: 'svg', margin: 0, errorCorrectionLevel: 'L', color: { dark: '#18181bff', light: '#ffffff00' } })
    ).then((svg) => alive && setQr(svg)).catch(() => {})
    return () => { alive = false }
  }, [qrUrl])

  const { badge } = site
  const year = new Date().getFullYear()
  const strapText = badge.strapText.repeat(8).toUpperCase()

  return (
    <div className={`pointer-events-none ${className.includes("absolute") ? "" : "relative"} ${className}`} style={{ width, height: strap, ...(scale !== 1 ? { transform: `scale(${scale})`, transformOrigin: origin } : {}) }}>
      {!noStrap && (
<>
      {/* Lanyard: drawn from a point at the top centre; strands follow the card */}
      <div
        className="absolute -inset-x-[600px] top-0 h-[2000px]"
        style={fade ? { WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 56px)', maskImage: 'linear-gradient(to bottom, transparent 0, #000 56px)' } : undefined}
      >
      <svg className="absolute left-1/2 top-0 h-px w-px overflow-visible" aria-hidden="true">
        <defs>
          <path id="strap-l" ref={pathL} d="" />
          <path id="strap-r" ref={pathR} d="" />
        </defs>
        {['strap-l', 'strap-r'].map((id) => (
          <g key={id}>
            <use href={`#${id}`} fill="none" stroke="#141416" strokeWidth="18" />
            <use href={`#${id}`} fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="15.4" strokeDasharray="2.4 2.6" />
            <use href={`#${id}`} fill="none" stroke="#1d1d20" strokeWidth="13.2" />
            <text fill="rgba(255,255,255,.78)" fontFamily="Space Mono, monospace" fontSize="7" letterSpacing="2.2" dominantBaseline="central">
              <textPath href={`#${id}`} startOffset="20">{strapText}</textPath>
            </text>
          </g>
        ))}
      </svg>
      </div>

</>
      )}

      {/* Card hangs from its clasp at the end of the strap */}
      <div
        ref={cardRef}
        role="group"
        aria-label={`ID badge: ${site.name}, ${badge.role}. Drag it around; drag it left to turn it over and see a QR code that opens a WhatsApp chat.`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="badge-3d pointer-events-auto absolute left-0 top-full w-full origin-[50%_0] cursor-grab touch-none select-none will-change-transform active:cursor-grabbing"
      >
        {!noStrap && <Clasp />}
        <div className={`badge-3d relative ${noStrap ? '' : '-mt-[18px]'}`}>
          {/* ───── Front: profile ───── */}
          <div className="badge-face" aria-hidden={back}>
            <Sleeve>
              <div className="relative z-[1] overflow-hidden rounded-[9px] bg-white shadow-[0_0_0_1px_rgba(20,20,24,.085),0_1px_2px_rgba(20,20,24,.06)]">
                {/* Photo */}
                <div className="relative aspect-[1/0.8] overflow-hidden bg-gradient-to-b from-[#c9ccd3] to-[#e9eaee]">
                  {site.photo ? (
                    <img {...imgProps(site.photo, '340px')} fetchPriority="high" alt="" draggable="false" className="absolute inset-0 h-full w-full object-cover object-[50%_22%]" />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center pt-4 font-display text-6xl font-extrabold tracking-[-.05em] text-white/80">
                      {site.initials}
                    </span>
                  )}
                  <span className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/25 to-transparent" />
                  <span className="absolute inset-x-3.5 top-3 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[.12em] text-white">
                    <span>{badge.dept}</span>
                    <span>{year}</span>
                  </span>
                </div>

                <div className="px-4 pb-3.5 pt-3.5">
                  {/* Name + role */}
                  <p className="m-0 font-display text-[22px] font-bold leading-none tracking-[-.04em]" style={{ fontVariationSettings: "'opsz' 48" }}>
                    {site.name}
                  </p>
                  <p className="m-0 mt-1.5 flex items-baseline justify-between gap-2 text-[12.5px] font-medium text-ink">
                    {badge.role}
                    <span className="whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[.12em] text-dim">{badge.years}</span>
                  </p>

                  {/* Skills */}
                  <p className="m-0 mt-3 border-t border-hairline pt-2.5 font-mono text-[9px] uppercase tracking-[.12em] text-dim">Skills</p>
                  <ul className="m-0 mt-1.5 flex list-none flex-wrap gap-1 p-0">
                    {badge.skills.map((sk) => (
                      <li key={sk} className="rounded-full border border-hairline bg-well px-2 py-[3px] text-[10.5px] font-medium leading-none">
                        {sk}
                      </li>
                    ))}
                  </ul>

                  {/* Availability */}
                  <p className="m-0 mt-3 flex items-center justify-between border-t border-black/10 pt-2.5 font-mono text-[9.5px] uppercase tracking-[.12em] text-dim">
                    <span>{site.location}</span>
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <i className="h-1.5 w-1.5 rounded-full bg-[#2f9e62] shadow-[0_0_0_3px_rgba(47,158,98,.18)]" />
                      {badge.availability}
                    </span>
                  </p>
                </div>
              </div>
            </Sleeve>
          </div>

          {/* ───── Back: QR code to scan with a phone ───── */}
          <div className="badge-face badge-back absolute inset-0" aria-hidden={!back}>
            <Sleeve className="h-full">
              <div className="relative z-[1] flex h-full flex-col overflow-hidden rounded-[9px] bg-white shadow-[0_0_0_1px_rgba(20,20,24,.085),0_1px_2px_rgba(20,20,24,.06)]">
                <span className="flex items-center justify-between bg-ink px-3.5 py-3 font-mono text-[10px] font-bold uppercase tracking-[.12em] text-white">
                  <span className="inline-flex items-center gap-1.5">
                    {wa && <WhatsAppIcon className="h-3 w-3 text-[#25d366]" />}
                    {wa ? 'Chat on WhatsApp' : 'Scan to connect'}
                  </span>
                  <span>{year}</span>
                </span>
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-4">
                  <div
                    data-qr-link
                    className="badge-qr aspect-square w-[78%] cursor-pointer rounded-[10px] bg-white p-2.5 shadow-[0_0_0_1px_rgba(20,20,24,.1)] transition-shadow hover:shadow-[0_0_0_2px_#25d366]"
                    role="img"
                    aria-label={wa ? 'QR code: opens a WhatsApp chat with Franklin' : `QR code for ${qrUrl}`}
                    title={wa ? 'Scan with your phone, or click to open WhatsApp' : undefined}
                    dangerouslySetInnerHTML={{ __html: qr }}
                  />
                  <p className="m-0 mt-3.5 text-center font-display text-[18px] font-bold leading-none tracking-[-.04em]">{site.name}</p>
                  {wa ? (
                    <a
                      href={qrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={back ? 0 : -1}
                      data-qr-link
                      className="mt-1.5 whitespace-nowrap text-center font-mono text-[10px] tracking-[.02em] text-dim no-underline hover:text-ink"
                    >
                      WhatsApp · {site.phone}
                    </a>
                  ) : (
                    <p className="m-0 mt-1.5 text-center font-mono text-[10px] tracking-[.06em] text-dim">{qrUrl.replace(/^https?:\/\//, '')}</p>
                  )}
                </div>
                <p className="m-0 mx-4 flex items-center justify-between border-t border-black/10 py-2.5 font-mono text-[9.5px] uppercase tracking-[.12em] text-dim">
                  <span>{wa ? 'Scan or tap' : 'Scan me'}</span>
                  <span className="text-ink">← Drag to flip</span>
                </p>
              </div>
            </Sleeve>
          </div>
        </div>

        {/* Hint under the card (front only) */}
        <p className="badge-face pointer-events-none m-0 mt-3 text-center font-mono text-[10px] uppercase tracking-[.14em] text-dim">
          ← drag left to chat
        </p>
      </div>
    </div>
  )
}

/** Clear plastic sleeve around each side of the card */
function Sleeve({ children, className = '' }) {
  return (
    <div className={`sleeve relative rounded-[16px] border border-black/10 px-[9px] pb-[20px] pt-[34px] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_34px_60px_-26px_rgba(24,24,27,.45),0_8px_18px_-10px_rgba(24,24,27,.25)] ${className}`}>
      <span className="badge-seal absolute inset-x-0 top-0 h-[33px] rounded-t-[16px] border-b border-black/15" />
      <span className="badge-hole absolute left-1/2 top-[9px] h-[10px] w-12 -translate-x-1/2 rounded-md" />
      {children}
      <span className="badge-glass pointer-events-none absolute inset-0 z-[2] rounded-[16px]" />
    </div>
  )
}

function Clasp() {
  return (
    <div className="relative z-[3] mx-auto h-12 w-10" aria-hidden="true">
      <svg viewBox="0 0 40 48" width="40" height="48">
        <defs>
          <linearGradient id="clasp-metal" x1="0" x2="1">
            <stop offset="0" stopColor="#76767e" />
            <stop offset=".42" stopColor="#e4e4e9" />
            <stop offset=".58" stopColor="#aaaab2" />
            <stop offset="1" stopColor="#6c6c74" />
          </linearGradient>
        </defs>
        <rect x="9.5" y="-4" width="21" height="14" rx="2.4" fill="#141416" />
        <circle cx="20" cy="15" r="4.6" fill="none" stroke="url(#clasp-metal)" strokeWidth="2.4" />
        <path d="M20 19.2c4.6 0 6.6 3.8 6.6 8.4 0 5.6-2.8 10.2-6.6 10.2s-6.6-4.6-6.6-10.2c0-4.6 2-8.4 6.6-8.4z" fill="url(#clasp-metal)" />
        <path d="M16.6 25.2q3.4-2.8 6.8 0" fill="none" stroke="rgba(0,0,0,.32)" strokeWidth="1.1" />
        <circle cx="20" cy="43" r="3.1" fill="none" stroke="url(#clasp-metal)" strokeWidth="2" />
      </svg>
    </div>
  )
}

function WhatsAppIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}
