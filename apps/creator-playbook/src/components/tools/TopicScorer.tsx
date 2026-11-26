import { useState } from 'react'
import { Save, Trash2 } from 'lucide-react'
import { Slider, TextField, WidgetFrame } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

export const RUBRIC = [
  { key: 'hook', label: 'Hook', hint: 'Can I stop a stranger in 3 seconds?', risk: 'Weak hook: nobody gets far enough to see the story.' },
  { key: 'curiosity', label: 'Curiosity / retention', hint: 'Does the mystery pull people through the middle?', risk: 'Retention risk: the middle sags with no open loop.' },
  { key: 'payoff', label: 'Story payoff', hint: 'Is the ending (or the unanswered question) satisfying?', risk: 'Payoff risk: a flat ending kills shares and Part 2.' },
  { key: 'platform', label: 'Platform fit', hint: 'Does it suit TikTok and/or YouTube length and tone?', risk: 'Platform risk: right story, wrong format or length.' },
  { key: 'brand', label: 'Brand fit', hint: 'Is this a rabbit hole I can host, in my voice?', risk: 'Brand risk: it could be anyone\'s video, not mine.' },
  { key: 'sponsor', label: 'Sponsor friendliness', hint: 'Could a brand sit next to this comfortably?', risk: 'Sponsor risk: hard to monetize beyond AdSense.' },
  { key: 'ease', label: 'Production ease', hint: '10 = easiest. Research, visuals, edit cost.', risk: 'Production risk: edit cost could break the lanes.' },
  { key: 'series', label: 'Series potential', hint: 'Could this become Parts 1–3 or a recurring format?', risk: 'One-off: no compounding returning viewers.' },
] as const

type Key = (typeof RUBRIC)[number]['key']
type Scores = Record<Key, number>

const DEFAULT: Scores = { hook: 5, curiosity: 5, payoff: 5, platform: 5, brand: 5, sponsor: 5, ease: 5, series: 5 }

export function verdictFor(total: number, s: Scores) {
  // Any dimension at 3 or below on brand fit is an automatic reject: it is not my rabbit hole.
  if (s.brand <= 3) return { label: 'Reject', cls: 'bg-blood-500/20 text-blood-300 border-blood-500/50', note: 'Brand fit ≤ 3 is an automatic skip: not a rabbit hole I host.' }
  if (total >= 60) return { label: 'Greenlight', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/50', note: 'Schedule it. Batch it if it has series potential.' }
  if (total >= 45) return { label: 'Maybe', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/50', note: 'Fix the weakest dimension first, or test it as a Short before committing long-form.' }
  return { label: 'Reject', cls: 'bg-blood-500/20 text-blood-300 border-blood-500/50', note: 'Park it. Not every good story is a good video for this channel.' }
}

function typeTag(s: Scores) {
  if (s.series >= 7 && s.payoff >= 7) return 'Series / long-form'
  if (s.hook >= 8 && s.ease >= 7) return 'Short'
  if (s.ease <= 3) return 'Epic (replaces Lane 2)'
  if (s.curiosity >= 7) return 'Long-form one-off'
  return 'Short test first'
}

interface Saved { id: number; title: string; total: number; verdict: string; tag: string; date: string }

export function TopicScorer({ compact = false }: { compact?: boolean }) {
  const [scores, setScores] = useState<Scores>(DEFAULT)
  const [title, setTitle] = useState('')
  const [history, setHistory] = useLocalState<Saved[]>('topic-scores', [])

  const total = Object.values(scores).reduce((a, b) => a + b, 0)
  const v = verdictFor(total, scores)
  const tag = typeTag(scores)
  const weakest = RUBRIC.reduce((w, r) => (scores[r.key] < scores[w.key] ? r : w), RUBRIC[0])

  const save = () => {
    setHistory(h => [{ id: Date.now(), title: title.trim() || 'Untitled topic', total, verdict: v.label, tag, date: new Date().toISOString().slice(0, 10) }, ...h].slice(0, 30))
    setTitle('')
    setScores(DEFAULT)
  }

  return (
    <WidgetFrame emoji="🎯" title="Topic Scorer" hint="Score 1–10 on each of the 8 dimensions. 80 max: ≥60 Greenlight, 45–59 Maybe, below 45 Reject. Brand fit ≤3 is an automatic reject.">
      <TextField label="Topic" value={title} onChange={setTitle} placeholder="e.g. Jangan Buka Pintu Lantai 13" lang="id" />
      <div className={`mt-4 grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        {RUBRIC.map(r => (
          <Slider key={r.key} label={r.label} hint={r.hint} min={1} max={10} value={scores[r.key]} onChange={n => setScores(s => ({ ...s, [r.key]: n }))} />
        ))}
      </div>

      <div className="mt-5 grid gap-3 rounded-xl border border-ink-600 bg-ink-950 p-3.5 sm:grid-cols-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Total</p>
          <p className="font-mono text-2xl font-bold text-fog-100">{total}<span className="text-sm text-fog-500">/80</span></p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Verdict</p>
          <span className={`mt-1 inline-block rounded-lg border px-2.5 py-1 text-sm font-bold ${v.cls}`}>{v.label}</span>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Type</p>
          <p className="mt-1 text-sm font-semibold text-fog-100">{tag}</p>
        </div>
        <p className="text-xs leading-relaxed text-fog-300 sm:col-span-3">
          <strong className="text-fog-100">Main risk:</strong> {weakest.risk} <span className="text-fog-500">({weakest.label} = {scores[weakest.key]})</span>
          <br />
          {v.note}
        </p>
      </div>

      <button onClick={save} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-blood-500 py-2.5 text-sm font-semibold text-white hover:bg-blood-400">
        <Save size={14} /> Save score
      </button>

      {history.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-fog-400">Past scores (this device)</p>
          <ul className="space-y-1">
            {history.map(h => (
              <li key={h.id} className="flex items-center gap-2 rounded-lg border border-ink-700 bg-ink-900 px-2.5 py-1.5 text-xs">
                <span className="w-20 shrink-0 font-mono text-fog-500">{h.date}</span>
                <span lang="id" className="min-w-0 flex-1 truncate text-fog-200">{h.title}</span>
                <span className="shrink-0 font-mono text-fog-300">{h.total}</span>
                <span className={`shrink-0 font-semibold ${h.verdict === 'Greenlight' ? 'text-emerald-300' : h.verdict === 'Maybe' ? 'text-amber-300' : 'text-blood-300'}`}>{h.verdict}</span>
                <button onClick={() => setHistory(x => x.filter(y => y.id !== h.id))} aria-label="Delete" className="shrink-0 text-fog-500 hover:text-blood-300">
                  <Trash2 size={12} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </WidgetFrame>
  )
}
