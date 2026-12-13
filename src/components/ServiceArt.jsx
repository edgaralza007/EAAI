import React from 'react'

/**
 * Brand-colored diagrams for the service cards, drawn in SVG so they use the
 * site's own tokens (accent, ink, rule) instead of stock photography. Each is
 * a simplified picture of what the service delivers. 16:9, decorative; the
 * card title carries the meaning.
 */

const frame = 'h-full w-full'
const line = 'stroke-ink/25'
const node = 'fill-paper-raised stroke-ink/20'

function Process() {
  const xs = [150, 330, 510, 690]
  return (
    <>
      {xs.slice(0, -1).map((x, i) => (
        <line key={x} x1={x + 50} y1="205" x2={xs[i + 1] - 50} y2="205" className={line} strokeWidth="2" />
      ))}
      {xs.map((x, i) => (
        <g key={x}>
          <rect
            x={x - 50}
            y="165"
            width="100"
            height="80"
            rx="8"
            className={i === 2 ? 'fill-accent stroke-accent' : node}
            strokeWidth="2"
          />
          <rect x={x - 28} y="190" width="56" height="6" rx="3" className={i === 2 ? 'fill-white/90' : 'fill-ink/25'} />
          <rect x={x - 28} y="208" width="36" height="6" rx="3" className={i === 2 ? 'fill-white/60' : 'fill-ink/15'} />
        </g>
      ))}
      {/* Feedback loop back to the start: the improved process. */}
      <path d="M690 255 V310 H150 V255" fill="none" className="stroke-accent" strokeWidth="2" strokeDasharray="6 7" />
      <path d="M143 266 L150 254 L157 266" fill="none" className="stroke-accent" strokeWidth="2" />
    </>
  )
}

function Website() {
  return (
    <>
      <rect x="130" y="70" width="540" height="310" rx="8" className="fill-paper-raised stroke-ink/20" strokeWidth="2" />
      <line x1="130" y1="108" x2="670" y2="108" className="stroke-ink/15" strokeWidth="2" />
      {[154, 172, 190].map((cx) => (
        <circle key={cx} cx={cx} cy="89" r="5" className="fill-ink/20" />
      ))}
      <rect x="240" y="80" width="260" height="18" rx="9" className="fill-ink/10" />
      <rect x="164" y="138" width="190" height="14" rx="7" className="fill-ink" />
      <rect x="164" y="162" width="150" height="14" rx="7" className="fill-ink" />
      <rect x="164" y="194" width="210" height="7" rx="3.5" className="fill-ink/25" />
      <rect x="164" y="210" width="180" height="7" rx="3.5" className="fill-ink/25" />
      <rect x="164" y="238" width="96" height="30" rx="6" className="fill-accent" />
      <rect x="400" y="132" width="236" height="140" rx="8" className="fill-accent-wash" />
      <path d="M400 252 L470 200 L520 236 L566 190 L636 252 V264 a8 8 0 0 1 -8 8 H408 a8 8 0 0 1 -8 -8 Z" className="fill-accent/30" />
      {[164, 308, 452].map((x) => (
        <g key={x}>
          <rect x={x} y="298" width="128" height="58" rx="6" className="fill-paper stroke-ink/15" strokeWidth="2" />
          <rect x={x + 14} y="314" width="56" height="6" rx="3" className="fill-ink/30" />
          <rect x={x + 14} y="328" width="88" height="6" rx="3" className="fill-ink/15" />
        </g>
      ))}
    </>
  )
}

function Crm() {
  return (
    <>
      {/* Conversation */}
      <rect x="110" y="110" width="220" height="64" rx="12" className="fill-paper-raised stroke-ink/20" strokeWidth="2" />
      <rect x="132" y="132" width="130" height="7" rx="3.5" className="fill-ink/30" />
      <rect x="132" y="148" width="86" height="7" rx="3.5" className="fill-ink/15" />
      <rect x="150" y="196" width="220" height="64" rx="12" className="fill-accent" />
      <rect x="172" y="218" width="140" height="7" rx="3.5" className="fill-white/90" />
      <rect x="172" y="234" width="94" height="7" rx="3.5" className="fill-white/60" />
      <rect x="110" y="282" width="180" height="64" rx="12" className="fill-paper-raised stroke-ink/20" strokeWidth="2" />
      <rect x="132" y="304" width="110" height="7" rx="3.5" className="fill-ink/30" />
      <rect x="132" y="320" width="70" height="7" rx="3.5" className="fill-ink/15" />
      {/* Hand-off into the pipeline */}
      <line x1="400" y1="225" x2="450" y2="225" className="stroke-accent" strokeWidth="2" />
      <path d="M442 217 L452 225 L442 233" fill="none" className="stroke-accent" strokeWidth="2" />
      {/* Pipeline stages */}
      {[470, 560, 650].map((x, col) => (
        <g key={x}>
          <rect x={x} y="100" width="76" height="12" rx="6" className={col === 2 ? 'fill-accent' : 'fill-ink/20'} />
          {Array.from({ length: 3 - col }).map((_, r) => (
            <g key={r}>
              <rect x={x} y={130 + r * 76} width="76" height="62" rx="8" className={node} strokeWidth="2" />
              <circle cx={x + 18} cy={150 + r * 76} r="7" className={col === 2 ? 'fill-accent' : 'fill-ink/25'} />
              <rect x={x + 12} y={170 + r * 76} width="48" height="6" rx="3" className="fill-ink/20" />
            </g>
          ))}
        </g>
      ))}
    </>
  )
}

function Agents() {
  const cx = 400
  const cy = 225
  const sats = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return { x: cx + Math.cos(a) * 150, y: cy + Math.sin(a) * 135 }
  })
  return (
    <>
      <circle cx={cx} cy={cy} r="88" fill="none" className="stroke-accent/30" strokeWidth="2" strokeDasharray="4 8" />
      {sats.map((s, i) => (
        <line key={i} x1={cx} y1={cy} x2={s.x} y2={s.y} className={line} strokeWidth="2" />
      ))}
      {sats.map((s, i) => (
        <g key={i}>
          <rect x={s.x - 26} y={s.y - 20} width="52" height="40" rx="8" className={i % 2 ? 'fill-accent-wash stroke-accent/40' : node} strokeWidth="2" />
          <rect x={s.x - 13} y={s.y - 4} width="26" height="6" rx="3" className={i % 2 ? 'fill-accent/60' : 'fill-ink/25'} />
        </g>
      ))}
      <circle cx={cx} cy={cy} r="40" className="fill-accent" />
      <path d="M382 225 L396 239 L420 211" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

const art = { process: Process, website: Website, crm: Crm, agents: Agents }

export default function ServiceArt({ kind }) {
  const Art = art[kind]
  return (
    <svg
      viewBox="0 0 800 450"
      className={frame}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="450" className="fill-accent-wash" />
      <Art />
    </svg>
  )
}
