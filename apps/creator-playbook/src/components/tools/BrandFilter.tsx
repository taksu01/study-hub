import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { TextField, WidgetFrame } from '../ui'

type Outcome = 'host' | 'twist' | 'skip'
interface Q {
  id: string
  q: string
  help: string
  /** what happens on each answer: next question id, or an outcome with a reason */
  yes: string | { out: Outcome; why: string }
  no: string | { out: Outcome; why: string }
}

const QS: Q[] = [
  {
    id: 'sensitive',
    q: 'Does it touch politics, war, religion, an unfolding real tragedy, or creator drama?',
    help: 'These have failed for me on TikTok and break the tone rules.',
    yes: { out: 'skip', why: 'Sensitive territory: off-brand and has underperformed on TikTok. Not worth the risk.' },
    no: 'rabbit',
  },
  {
    id: 'rabbit',
    q: 'Is there a mystery, eerie or strange core: a rabbit hole?',
    help: 'Unexplained events, ARGs, analog horror, internet mysteries, strange places.',
    yes: 'host',
    no: 'angle',
  },
  {
    id: 'angle',
    q: 'Can I find an eerie or mysterious angle inside it?',
    help: 'e.g. a viral meme → the unsettling origin story behind it.',
    yes: { out: 'twist', why: 'The trend itself is not mine, but the eerie angle is. Cover the angle, not the trend.' },
    no: { out: 'skip', why: 'No rabbit hole means no reason for this host to be here. Let it pass.' },
  },
  {
    id: 'host',
    q: 'Can I host it on camera: tell it, guide it, perform it?',
    help: 'Not just react, duet or repost. The audience comes for me.',
    yes: 'global',
    no: { out: 'twist', why: 'Reframe it as a retelling with me guiding: cold open, my narration, my set.' },
  },
  {
    id: 'global',
    q: 'Is it an internet/global mystery rather than a generic local ghost story?',
    help: 'Generic local ghost stories have underperformed internet/global mysteries for me.',
    yes: 'fresh',
    no: { out: 'twist', why: 'Find the internet angle (documents, forum threads, "could this be real?") or the specific, strange detail. Generic local ghost stories underperform.' },
  },
  {
    id: 'fresh',
    q: 'Is it still rising, or do I have an angle nobody covered yet?',
    help: 'If five channels already told it the same way, I need a new door into it.',
    yes: 'lane',
    no: { out: 'twist', why: 'Saturated. Enter through what others missed: a sequel, the aftermath, the unanswered detail.' },
  },
  {
    id: 'lane',
    q: 'Does it fit a lane: a Short, or a 10–15 min modular long-form?',
    help: 'Past ~20 minutes, edit cost explodes and the lanes break.',
    yes: { out: 'host', why: 'My rabbit hole, my format, my lane. Score it in the Topic Scorer and schedule it.' },
    no: { out: 'twist', why: 'Too big for one video. Cut it into a modular series of 10–15 min parts, batched before Part 1 goes out.' },
  },
]

const OUT = {
  host: { label: 'Host it', cls: 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200', emoji: '🎙️' },
  twist: { label: 'Twist it', cls: 'border-amber-500/60 bg-amber-950/40 text-amber-200', emoji: '🌀' },
  skip: { label: 'Skip it', cls: 'border-blood-500/60 bg-blood-900/40 text-blood-300', emoji: '🚪' },
}

export function BrandFilter() {
  const [trend, setTrend] = useState('')
  const [path, setPath] = useState<{ id: string; a: boolean }[]>([])
  const [result, setResult] = useState<{ out: Outcome; why: string } | null>(null)
  const [curId, setCurId] = useState(QS[0].id)
  const current = result ? null : QS.find(q => q.id === curId)!

  const answer = (a: boolean) => {
    if (!current) return
    const nxt = a ? current.yes : current.no
    setPath(p => [...p, { id: current.id, a }])
    if (typeof nxt === 'string') setCurId(nxt)
    else setResult(nxt)
  }
  const reset = () => { setPath([]); setResult(null); setCurId(QS[0].id) }

  return (
    <WidgetFrame
      emoji="🧪"
      title="Trend Brand Filter"
      hint="Is this a rabbit hole I can host? Answer honestly; it ends in Host it / Twist it / Skip it."
      actions={<button onClick={reset} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100"><RotateCcw size={11} /> Restart</button>}
    >
      <TextField label="Trend / topic" value={trend} onChange={setTrend} placeholder="e.g. a viral 'backrooms' clip" />

      <ol className="mt-4 space-y-1.5">
        {path.map((p, i) => {
          const q = QS.find(x => x.id === p.id)!
          return (
            <li key={i} className="flex items-start gap-2 text-xs text-fog-400">
              <span className={`mt-0.5 shrink-0 rounded px-1.5 font-bold ${p.a ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blood-500/20 text-blood-300'}`}>{p.a ? 'YES' : 'NO'}</span>
              <span>{q.q}</span>
            </li>
          )
        })}
      </ol>

      {current && (
        <div className="mt-3 rounded-xl border border-ink-600 bg-ink-950 p-4">
          <p className="text-[11px] uppercase tracking-wider text-fog-500">Question {path.length + 1}</p>
          <p className="mt-1 text-sm font-semibold leading-relaxed text-fog-100">{current.q}</p>
          <p className="mt-1 text-xs text-fog-400">{current.help}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => answer(true)} className="rounded-lg border border-emerald-600/50 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-950/50">Yes</button>
            <button onClick={() => answer(false)} className="rounded-lg border border-blood-600/50 py-2 text-sm font-semibold text-blood-300 hover:bg-blood-900/50">No</button>
          </div>
        </div>
      )}

      {result && (
        <div className={`mt-3 rounded-xl border-2 p-4 ${OUT[result.out].cls}`}>
          <p className="text-xl font-black">{OUT[result.out].emoji} {OUT[result.out].label}</p>
          {trend.trim() && <p className="mt-0.5 text-xs opacity-80">“{trend.trim()}”</p>}
          <p className="mt-2 text-sm leading-relaxed text-fog-100">{result.why}</p>
        </div>
      )}
    </WidgetFrame>
  )
}
