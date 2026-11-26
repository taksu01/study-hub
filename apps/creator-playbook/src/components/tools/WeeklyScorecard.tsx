import { useState } from 'react'
import { Lock, Save, Trash2 } from 'lucide-react'
import { NumberField, WidgetFrame } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

interface Entry {
  week: string
  uploads: number
  tests: number
  conversions: number
  deals: number
  income: number
  daysOff: number
}

function mondayOf(d = new Date()) {
  const x = new Date(d)
  const day = (x.getDay() + 6) % 7
  x.setDate(x.getDate() - day)
  return x.toISOString().slice(0, 10)
}

const EMPTY = (): Entry => ({ week: mondayOf(), uploads: 0, tests: 0, conversions: 0, deals: 0, income: 0, daysOff: 0 })

function Spark({ values, color }: { values: number[]; color: string }) {
  if (values.length < 2) return <span className="text-[10px] text-fog-500">needs 2+ weeks</span>
  const max = Math.max(...values, 1)
  const w = 120, h = 28
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-7 w-full max-w-[120px]" aria-hidden>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function WeeklyScorecard() {
  const [entries, setEntries] = useLocalState<Entry[]>('scorecard', [])
  const [draft, setDraft] = useState<Entry>(EMPTY)
  const set = (k: keyof Omit<Entry, 'week'>) => (n: number) => setDraft(d => ({ ...d, [k]: n }))

  const save = () => {
    setEntries(e => [...e.filter(x => x.week !== draft.week), draft].sort((a, b) => a.week.localeCompare(b.week)).slice(-26))
    setDraft(EMPTY())
  }

  const shipped = draft.uploads > 0
  const tested = draft.tests > 0
  const rested = draft.daysOff >= 1
  const recent = entries.slice(-8)

  return (
    <WidgetFrame emoji="📋" title="Weekly Scorecard" hint='Judge the system, not single videos. "Did I ship? Did I test? Did I rest?" Not "did it go viral?"'>
      <p className="mb-3 flex items-start gap-1.5 rounded-lg border border-ink-600 bg-ink-950 px-3 py-2 text-[11px] leading-relaxed text-fog-400">
        <Lock size={12} className="mt-0.5 shrink-0 text-fog-300" />
        Everything you type here stays in this browser's storage. It is never uploaded or committed to the public repo.
      </p>
      <label className="mb-3 block">
        <span className="text-xs font-semibold text-fog-300">Week starting</span>
        <input type="date" value={draft.week} onChange={e => setDraft(d => ({ ...d, week: e.target.value }))} className="mt-1 w-full rounded-lg border border-ink-600 bg-ink-950 px-2.5 py-2 text-sm text-fog-100 [color-scheme:dark]" />
      </label>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <NumberField label="Uploads shipped" value={draft.uploads} onChange={set('uploads')} />
        <NumberField label="Tests run" value={draft.tests} onChange={set('tests')} />
        <NumberField label="Conversions tracked" value={draft.conversions} onChange={set('conversions')} />
        <NumberField label="Deals closed" value={draft.deals} onChange={set('deals')} />
        <NumberField label="Content income (month to date)" value={draft.income} onChange={set('income')} step={100} />
        <NumberField label="Days off taken" value={draft.daysOff} onChange={set('daysOff')} />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        {[['Shipped?', shipped], ['Tested?', tested], ['Rested?', rested]].map(([l, ok]) => (
          <div key={l as string} className={`rounded-lg border py-2 font-semibold ${ok ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-300' : 'border-ink-600 text-fog-500'}`}>
            {ok ? '✓' : '·'} {l as string}
          </div>
        ))}
      </div>

      <button onClick={save} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-blood-500 py-2.5 text-sm font-semibold text-white hover:bg-blood-400">
        <Save size={14} /> Save this week
      </button>

      {entries.length > 0 && (
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {([['Uploads', 'uploads', '#38bdf8'], ['Conversions', 'conversions', '#fbbf24'], ['Deals', 'deals', '#34d399'], ['Income trend', 'income', '#e05a4e']] as const).map(([label, k, c]) => (
              <div key={k} className="rounded-lg border border-ink-700 bg-ink-900 p-2">
                <p className="text-[10px] uppercase tracking-wider text-fog-500">{label}</p>
                <Spark values={recent.map(e => e[k])} color={c} />
              </div>
            ))}
          </div>
          <ul className="space-y-1">
            {[...entries].reverse().map(e => (
              <li key={e.week} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 rounded-lg border border-ink-700 bg-ink-900 px-2.5 py-1.5 font-mono text-[11px] text-fog-300">
                <span className="text-fog-500">{e.week}</span>
                <span>⬆{e.uploads}</span><span>🧪{e.tests}</span><span>🎯{e.conversions}</span><span>🤝{e.deals}</span><span>🌙{e.daysOff}</span>
                <button onClick={() => setEntries(x => x.filter(y => y.week !== e.week))} aria-label="Delete week" className="ml-auto text-fog-500 hover:text-blood-300"><Trash2 size={12} /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </WidgetFrame>
  )
}
