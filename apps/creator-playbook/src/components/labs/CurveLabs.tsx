import { useMemo, useState } from 'react'
import { Segmented, Slider, WidgetFrame } from '../ui'

/* ───────────────── Retention curve (M2.4) ───────────────── */

type Shape = 'greeting' | 'cold' | 'rehook' | 'sponsor'

const SHAPES: Record<Shape, { label: string; note: string }> = {
  greeting: { label: '"Halo semua" intro', note: 'A steep cliff in the first seconds. Everyone who came for the mystery leaves during the greeting, and the rest of the curve never recovers.' },
  cold: { label: 'Cold open', note: 'A much smaller initial drop. Then a slow, steady leak through the middle, because nothing re-hooks.' },
  rehook: { label: 'Cold open + re-hooks', note: 'A small bump every 30–60 s, where a new question or a pattern interrupt catches the leavers. The payoff near the end can even rise (rewatches / skipping back).' },
  sponsor: { label: 'Sponsor cliff', note: 'A sudden drop at the ad read. Story-native integrations and a cliffhanger right before the read flatten it.' },
}

function curve(shape: Shape, t: number): number {
  // t in [0,1], returns % still watching. Illustrative shapes only.
  const base = (start: number, decay: number) => start * Math.exp(-decay * t)
  switch (shape) {
    case 'greeting':
      return t < 0.04 ? 100 - (t / 0.04) * 52 : base(48, 1.1)
    case 'cold':
      return t < 0.04 ? 100 - (t / 0.04) * 22 : base(78, 1.2)
    case 'rehook': {
      const v = t < 0.04 ? 100 - (t / 0.04) * 20 : base(80, 0.75)
      const bumps = [0.2, 0.4, 0.6, 0.8].reduce((acc, c) => acc + 4 * Math.exp(-((t - c) ** 2) / 0.0012), 0)
      const payoff = 7 * Math.exp(-((t - 0.9) ** 2) / 0.002)
      return Math.min(100, v + bumps + payoff)
    }
    case 'sponsor': {
      const v = t < 0.04 ? 100 - (t / 0.04) * 22 : base(78, 1.0)
      return t > 0.35 ? v * 0.72 : v
    }
  }
}

export function RetentionCurve() {
  const [shape, setShape] = useState<Shape>('greeting')
  const [len, setLen] = useState(180)
  const W = 320, H = 160
  const pts = useMemo(() => Array.from({ length: 101 }, (_, i) => i / 100).map(t => [t, curve(shape, t)] as const), [shape])
  const avg = pts.reduce((a, [, v]) => a + v, 0) / pts.length
  const path = pts.map(([t, v], i) => `${i ? 'L' : 'M'}${(t * W).toFixed(1)},${(H - (v / 100) * H).toFixed(1)}`).join(' ')
  const avd = Math.round((avg / 100) * len)
  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  return (
    <WidgetFrame emoji="📉" title="Retention curve reader" hint="Illustrative shapes, not real analytics. Switch shapes and read the story each curve tells.">
      <Segmented size="sm" value={shape} onChange={setShape} options={(Object.keys(SHAPES) as Shape[]).map(k => ({ value: k, label: SHAPES[k].label }))} />
      <div className="mt-3 overflow-hidden rounded-xl border border-ink-700 bg-ink-950 p-2">
        <svg viewBox={`-28 -8 ${W + 36} ${H + 28}`} className="w-full" role="img" aria-label={`Retention curve: ${SHAPES[shape].label}`}>
          {[0, 25, 50, 75, 100].map(y => (
            <g key={y}>
              <line x1="0" x2={W} y1={H - (y / 100) * H} y2={H - (y / 100) * H} stroke="#222836" />
              <text x="-6" y={H - (y / 100) * H + 3} fontSize="9" textAnchor="end" fill="#5d6b80">{y}%</text>
            </g>
          ))}
          {shape === 'rehook' && [0.2, 0.4, 0.6, 0.8].map(c => <line key={c} x1={c * W} x2={c * W} y1="0" y2={H} stroke="#a78bfa" strokeDasharray="2 3" opacity="0.5" />)}
          {shape === 'sponsor' && <line x1={0.35 * W} x2={0.35 * W} y1="0" y2={H} stroke="#fbbf24" strokeDasharray="3 3" />}
          <path d={`${path} L${W},${H} L0,${H} Z`} fill="#c0392b" opacity="0.12" />
          <path d={path} fill="none" stroke="#e05a4e" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="0" y={H + 16} fontSize="9" fill="#5d6b80">0:00</text>
          <text x={W} y={H + 16} fontSize="9" textAnchor="end" fill="#5d6b80">{mmss(len)}</text>
        </svg>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-fog-200">{SHAPES[shape].note}</p>
      <div className="mt-3 grid items-end gap-3 sm:grid-cols-2">
        <Slider label="Video length" value={len} min={30} max={900} step={15} onChange={setLen} format={mmss} />
        <p className="text-sm text-fog-300">
          Average viewed ≈ <span className="font-mono text-fog-100">{Math.round(avg)}%</span> → AVD ≈ <span className="font-mono text-fog-100">{mmss(avd)}</span>
        </p>
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── Trend lifecycle (M5.1) ───────────────── */

const PHASES = [
  { to: 0.2, name: 'Emerging', cls: 'text-sky-300', advice: 'Too early for long-form: little search demand yet. Test it as a Short and watch the comments.' },
  { to: 0.45, name: 'Rising', cls: 'text-emerald-300', advice: "The storyteller's window: people are curious, and few deep retellings exist yet. Batch it now." },
  { to: 0.6, name: 'Peak', cls: 'text-amber-300', advice: 'Everyone is posting it. Enter only with a twist: an angle, a sequel, or the detail others missed.' },
  { to: 0.8, name: 'Saturated', cls: 'text-orange-300', advice: 'Viewers are tired of the same retelling. Go deeper (a full ARG breakdown) or skip.' },
  { to: 1.01, name: 'Faded', cls: 'text-fog-400', advice: 'Gone from the feed, but evergreen mysteries can live on in search. Fine for a long-form "deep dive", not for a trend Short.' },
]

export function TrendLifecycle() {
  const [x, setX] = useState(0.3)
  const W = 320, H = 130
  const f = (t: number) => Math.exp(-((t - 0.5) ** 2) / 0.035)
  const path = Array.from({ length: 101 }, (_, i) => i / 100).map((t, i) => `${i ? 'L' : 'M'}${t * W},${H - f(t) * (H - 10)}`).join(' ')
  const phase = PHASES.find(p => x < p.to)!

  return (
    <WidgetFrame emoji="🌒" title="Trend lifecycle" hint="Drag to choose when you would enter. The curve is a shape, not data.">
      <div className="overflow-hidden rounded-xl border border-ink-700 bg-ink-950 p-2">
        <svg viewBox={`0 -6 ${W} ${H + 24}`} className="w-full" role="img" aria-label="Trend lifecycle curve">
          <rect x={0.2 * W} width={0.25 * W} y="-6" height={H + 6} fill="#34d399" opacity="0.08" />
          {PHASES.map((p, i) => {
            const from = i === 0 ? 0 : PHASES[i - 1].to
            return <text key={p.name} x={((from + Math.min(p.to, 1)) / 2) * W} y={H + 14} fontSize="9" textAnchor="middle" fill="#7d8ca3">{p.name}</text>
          })}
          <path d={path} fill="none" stroke="#7d8ca3" strokeWidth="2" />
          <line x1={x * W} x2={x * W} y1="-6" y2={H} stroke="#e05a4e" strokeWidth="2" />
          <circle cx={x * W} cy={H - f(x) * (H - 10)} r="5" fill="#e05a4e" />
        </svg>
      </div>
      <input type="range" min={0} max={1} step={0.01} value={x} onChange={e => setX(Number(e.target.value))} className="mt-2 w-full accent-blood-500" aria-label="Entry point" />
      <p className={`mt-2 text-sm font-bold ${phase.cls}`}>{phase.name}</p>
      <p className="text-sm leading-relaxed text-fog-200">{phase.advice}</p>
    </WidgetFrame>
  )
}
