import { RotateCcw } from 'lucide-react'
import { NumberField, Segmented, WidgetFrame, fmt } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

// Neutral placeholders: round illustrative numbers, NOT real channel data.
const PLACEHOLDER = {
  shortsViews: 3_000_000,
  shortsRpm: 0.05,
  longViews: 200_000,
  longRpm: 1,
  deals: 1,
  dealValue: 500,
  other: 0,
}
type Inputs = typeof PLACEHOLDER

export function TwoEngine() {
  const [v, setV] = useLocalState<Inputs>('two-engine', PLACEHOLDER)
  const [cur, setCur] = useLocalState<'USD' | 'IDR'>('two-engine-cur', 'USD')
  const set = (k: keyof Inputs) => (n: number) => setV(x => ({ ...x, [k]: n }))
  const money = (n: number) => (cur === 'USD' ? `$${fmt(n)}` : `Rp${fmt(n)}`)

  const shorts = (v.shortsViews / 1000) * v.shortsRpm
  const long = (v.longViews / 1000) * v.longRpm
  const sponsor = v.deals * v.dealValue
  const total = shorts + long + sponsor + v.other
  const views = v.shortsViews + v.longViews

  const rows = [
    { key: 'shorts', label: 'Shorts ads', value: shorts, color: 'bg-sky-400' },
    { key: 'long', label: 'Long-form ads', value: long, color: 'bg-violet-400' },
    { key: 'sponsor', label: 'Sponsors', value: sponsor, color: 'bg-amber-400' },
    { key: 'other', label: 'Affiliate / other', value: v.other, color: 'bg-emerald-400' },
  ]
  const pct = (n: number, d: number) => (d > 0 ? Math.round((n / d) * 100) : 0)
  const shortsViewShare = pct(v.shortsViews, views)
  const shortsMoneyShare = pct(shorts, total)
  const perK = (rev: number, vw: number) => (vw > 0 ? (rev / vw) * 1000 : 0)
  const ratio = perK(shorts, v.shortsViews) > 0 ? perK(long, v.longViews) / perK(shorts, v.shortsViews) : 0

  return (
    <WidgetFrame
      emoji="⚙️"
      title="Two-Engine Calculator"
      hint="Placeholder numbers by default, not real data. Type in your own; they stay in this browser only."
      actions={
        <div className="flex items-center gap-2">
          <Segmented size="sm" value={cur} onChange={setCur} options={[{ value: 'USD', label: 'USD' }, { value: 'IDR', label: 'IDR' }]} />
          <button onClick={() => setV(PLACEHOLDER)} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100"><RotateCcw size={11} /> Reset</button>
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset className="space-y-2 rounded-xl border border-sky-500/30 p-3">
          <legend className="px-1 text-xs font-bold text-sky-300">Engine 1 · Reach (Shorts)</legend>
          <NumberField label="Shorts views / month" value={v.shortsViews} onChange={set('shortsViews')} step={10000} />
          <NumberField label="Shorts RPM (per 1,000 views)" value={v.shortsRpm} onChange={set('shortsRpm')} step={0.01} suffix={cur} />
        </fieldset>
        <fieldset className="space-y-2 rounded-xl border border-violet-500/30 p-3">
          <legend className="px-1 text-xs font-bold text-violet-300">Engine 2 · Money (long-form)</legend>
          <NumberField label="Long-form views / month" value={v.longViews} onChange={set('longViews')} step={1000} />
          <NumberField label="Long-form RPM (per 1,000 views)" value={v.longRpm} onChange={set('longRpm')} step={0.1} suffix={cur} />
        </fieldset>
        <fieldset className="space-y-2 rounded-xl border border-amber-500/30 p-3 sm:col-span-2">
          <legend className="px-1 text-xs font-bold text-amber-300">Deals & other</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <NumberField label="Sponsor deals / month" value={v.deals} onChange={set('deals')} />
            <NumberField label="Average deal value" value={v.dealValue} onChange={set('dealValue')} step={50} suffix={cur} />
            <NumberField label="Affiliate / other" value={v.other} onChange={set('other')} step={10} suffix={cur} />
          </div>
        </fieldset>
      </div>

      <div className="mt-5 rounded-xl border border-ink-600 bg-ink-950 p-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Monthly total</p>
          <p className="font-mono text-xl font-bold text-fog-100">{money(total)}</p>
        </div>
        <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-ink-700">
          {rows.map(r => r.value > 0 && <div key={r.key} className={r.color} style={{ width: `${pct(r.value, total)}%` }} title={r.label} />)}
        </div>
        <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {rows.map(r => (
            <li key={r.key} className="flex items-center gap-2 text-xs">
              <span className={`h-2.5 w-2.5 rounded-sm ${r.color}`} />
              <span className="flex-1 text-fog-300">{r.label}</span>
              <span className="font-mono text-fog-100">{money(r.value)}</span>
              <span className="w-9 text-right font-mono text-fog-500">{pct(r.value, total)}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-ink-600 bg-ink-900 p-3">
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Shorts: share of views vs share of money</p>
          <p className="mt-1 font-mono text-lg text-fog-100">
            {shortsViewShare}% <span className="text-fog-500">of views →</span> {shortsMoneyShare}% <span className="text-fog-500">of money</span>
          </p>
        </div>
        <div className="rounded-xl border border-ink-600 bg-ink-900 p-3">
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Long-form earns per view</p>
          <p className="mt-1 font-mono text-lg text-fog-100">{ratio > 0 ? `${ratio.toFixed(0)}× ` : '—'}<span className="text-sm text-fog-500">a Shorts view</span></p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-fog-400">
        Read it as: Shorts are judged by the subscribers and long-form views they create, never by their ad money.
        Long-form is judged by revenue and returning viewers, never by raw views alone.
      </p>
    </WidgetFrame>
  )
}
