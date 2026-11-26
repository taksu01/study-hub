import { useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

/** Frame for every interactive lab / tool so they read as one family. */
export function WidgetFrame({
  emoji,
  title,
  hint,
  children,
  actions,
}: {
  emoji: string
  title: string
  hint?: string
  children: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-600 bg-ink-850 shadow-lg shadow-black/30">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-ink-700 bg-gradient-to-r from-ink-800 to-ink-850 px-4 py-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-bold text-fog-100">
            <span>{emoji}</span> {title}
          </p>
          {hint && <p className="mt-0.5 text-xs leading-snug text-fog-400">{hint}</p>}
        </div>
        {actions}
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  size = 'md',
}: {
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  size?: 'sm' | 'md'
}) {
  return (
    <div className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-ink-600 bg-ink-950 p-1">
      {options.map(o => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-lg font-semibold transition-colors ${size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'} ${
            o.value === value ? 'bg-blood-500 text-white' : 'text-fog-300 hover:bg-ink-800 hover:text-fog-100'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
  hint,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (n: number) => void
  format?: (n: number) => string
  hint?: string
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-fog-200">{label}</span>
        <span className="font-mono text-xs tabular-nums text-blood-300">{format ? format(value) : value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="mt-1.5 w-full accent-blood-500"
      />
      {hint && <span className="block text-[11px] leading-snug text-fog-500">{hint}</span>}
    </label>
  )
}

export function NumberField({
  label,
  value,
  onChange,
  suffix,
  step = 1,
  min = 0,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  suffix?: string
  step?: number
  min?: number
}) {
  return (
    <label className="block min-w-0">
      <span className="text-xs font-semibold text-fog-300">{label}</span>
      <span className="mt-1 flex items-center gap-1.5 rounded-lg border border-ink-600 bg-ink-950 px-2.5 focus-within:border-fog-400">
        <input
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={e => onChange(Math.max(min, Number(e.target.value) || 0))}
          className="w-full min-w-0 bg-transparent py-2 font-mono text-sm text-fog-100 outline-none"
        />
        {suffix && <span className="shrink-0 text-xs text-fog-500">{suffix}</span>}
      </span>
    </label>
  )
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  multiline,
  lang,
}: {
  label: string
  value: string
  onChange: (s: string) => void
  placeholder?: string
  multiline?: boolean
  lang?: string
}) {
  const cls = 'mt-1 w-full rounded-lg border border-ink-600 bg-ink-950 px-2.5 py-2 text-sm text-fog-100 placeholder:text-fog-500 outline-none focus:border-fog-400'
  return (
    <label className="block min-w-0">
      <span className="text-xs font-semibold text-fog-300">{label}</span>
      {multiline ? (
        <textarea lang={lang} rows={3} value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} className={`${cls} resize-y`} />
      ) : (
        <input lang={lang} value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} className={cls} />
      )}
    </label>
  )
}

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for non-secure contexts (LAN over http)
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setDone(true)
    setTimeout(() => setDone(false), 1400)
  }
  return (
    <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-ink-600 px-2 py-1 text-[11px] font-semibold text-fog-300 hover:border-fog-400 hover:text-fog-100">
      {done ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />} {done ? 'Copied' : label}
    </button>
  )
}

export function Check2({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <button onClick={onChange} className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-ink-800">
      <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked ? 'border-emerald-500 bg-emerald-500/20' : 'border-fog-500'}`}>
        {checked && <Check size={11} className="text-emerald-300" />}
      </span>
      <span className={`text-sm leading-snug ${checked ? 'text-fog-400' : 'text-fog-200'}`}>{children}</span>
    </button>
  )
}

export function Meter({ value, max, color = 'bg-blood-500' }: { value: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  return (
    <div className="h-2 overflow-hidden rounded-full bg-ink-700">
      <div className={`h-full rounded-full transition-all duration-300 ${color}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export const fmt = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M` : n >= 10_000 ? `${Math.round(n / 1000)}K` : Math.round(n).toLocaleString('en-US')
