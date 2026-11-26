import { useState } from 'react'
import { RotateCcw, Save, Trash2 } from 'lucide-react'
import { Check2, CopyButton, Meter, NumberField, Slider, TextField, WidgetFrame } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

/* ───────────────── Experiment card (M6.3) ───────────────── */

interface Exp { id: number; hypothesis: string; variable: string; weeks: number; metric: string; threshold: string; review: string }

const blank = (): Omit<Exp, 'id'> => ({ hypothesis: '', variable: '', weeks: 3, metric: 'Average % viewed (retention)', threshold: 'Keep if ≥ 70% retention on Shorts; kill after 3 tries below', review: '' })

export function ExperimentCard() {
  const [d, setD] = useState(blank)
  const [list, setList] = useLocalState<Exp[]>('experiments', [])
  const set = (k: keyof typeof d) => (v: string | number) => setD(x => ({ ...x, [k]: v }))
  const ready = d.hypothesis.trim() && d.variable.trim() && d.review
  const text = `EXPERIMENT\nIf I change: ${d.variable}\nI expect: ${d.hypothesis}\nWindow: ${d.weeks} weeks · Metric: ${d.metric}\nRule: ${d.threshold}\nReview on: ${d.review}\nEverything else stays the same.`

  return (
    <WidgetFrame emoji="🧪" title="Experiment card" hint="One variable, a fixed window, a threshold decided BEFORE you see results, and a review date.">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField label="The ONE thing I change" value={d.variable} onChange={set('variable')} placeholder="e.g. Shorts length 2:30 instead of 1:00" />
        <TextField label="What I expect" value={d.hypothesis} onChange={set('hypothesis')} placeholder="e.g. more long-form clicks per Short" />
        <NumberField label="Test window (weeks)" value={d.weeks} onChange={set('weeks')} min={1} />
        <TextField label="Metric that decides" value={d.metric} onChange={set('metric')} />
        <TextField label="Kill / keep rule" value={d.threshold} onChange={set('threshold')} />
        <label className="block">
          <span className="text-xs font-semibold text-fog-300">Review date</span>
          <input type="date" value={d.review} onChange={e => set('review')(e.target.value)} className="mt-1 w-full rounded-lg border border-ink-600 bg-ink-950 px-2.5 py-2 text-sm text-fog-100 [color-scheme:dark]" />
        </label>
      </div>
      <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-ink-600 bg-ink-950 p-3 font-mono text-xs leading-relaxed text-fog-200">{text}</pre>
      <div className="mt-2 flex flex-wrap justify-end gap-2">
        <CopyButton text={text} />
        <button disabled={!ready} onClick={() => { setList(l => [{ id: Date.now(), ...d }, ...l].slice(0, 20)); setD(blank()) }} className="flex items-center gap-1 rounded-lg bg-blood-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blood-400 disabled:opacity-40">
          <Save size={12} /> Save experiment
        </button>
      </div>
      {list.length > 0 && (
        <ul className="mt-3 space-y-1">
          {list.map(e => (
            <li key={e.id} className="flex items-center gap-2 rounded-lg border border-ink-700 bg-ink-900 px-2.5 py-1.5 text-xs">
              <span className="font-mono text-fog-500">{e.review}</span>
              <span className="min-w-0 flex-1 truncate text-fog-200">{e.variable}</span>
              <button onClick={() => setList(l => l.filter(x => x.id !== e.id))} aria-label="Delete" className="text-fog-500 hover:text-blood-300"><Trash2 size={12} /></button>
            </li>
          ))}
        </ul>
      )}
    </WidgetFrame>
  )
}

/* ───────────────── Pitch funnel math (M7.3) ───────────────── */

export function PitchFunnel() {
  const [perWeek, setPerWeek] = useState(5)
  const [replyRate, setReplyRate] = useState(20)
  const [closeRate, setCloseRate] = useState(25)
  const [weeks, setWeeks] = useState(4)
  const [replies, setReplies] = useState(0)
  const [closed, setClosed] = useState(0)

  const pitchesMonth = perWeek * 4.3
  const repliesMonth = pitchesMonth * (replyRate / 100)
  const dealsMonth = repliesMonth * (closeRate / 100)
  const sent = perWeek * weeks

  let diag = 'Keep going. The sample is still small.'
  let tone = 'border-ink-600 bg-ink-950 text-fog-200'
  if (weeks >= 4 && replies === 0) {
    diag = `${sent} pitches over ${weeks} weeks and zero replies → fix the subject line and the targeting (right person? right brand fit?).`
    tone = 'border-blood-500/50 bg-blood-900/30 text-blood-300'
  } else if (replies > 0 && closed === 0 && weeks >= 4) {
    diag = `${replies} replies but no close → the door opens, the offer doesn't land. Fix the offer and pricing: lead with the integration idea, add conversion proof, offer a clear package.`
    tone = 'border-amber-500/50 bg-amber-950/30 text-amber-200'
  } else if (closed > 0) {
    diag = `${closed} closed from ${sent} pitches. Log it as a case study, and track closed deals and conversions per month, not pitches sent.`
    tone = 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200'
  }

  return (
    <WidgetFrame emoji="📨" title="Pitch funnel math" hint="Top half: planning with assumed rates (placeholders, not benchmarks). Bottom half: diagnose your real results with the kill rules.">
      <div className="grid gap-3 sm:grid-cols-3">
        <Slider label="Pitches / week" value={perWeek} min={1} max={20} onChange={setPerWeek} />
        <Slider label="Assumed reply rate" value={replyRate} min={0} max={60} onChange={setReplyRate} format={n => `${n}%`} />
        <Slider label="Assumed close rate (of replies)" value={closeRate} min={0} max={80} onChange={setCloseRate} format={n => `${n}%`} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[['Pitches / mo', pitchesMonth], ['Replies / mo', repliesMonth], ['Deals / mo', dealsMonth]].map(([l, n]) => (
          <div key={l as string} className="rounded-lg border border-ink-600 bg-ink-950 py-2">
            <p className="text-[10px] uppercase tracking-wider text-fog-500">{l as string}</p>
            <p className="font-mono text-lg font-bold text-fog-100">{(n as number).toFixed(1)}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-ink-700 pt-4">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-fog-400">My actual results</p>
        <div className="grid grid-cols-3 gap-2">
          <NumberField label="Weeks pitching" value={weeks} onChange={setWeeks} />
          <NumberField label="Replies" value={replies} onChange={setReplies} />
          <NumberField label="Closed" value={closed} onChange={setClosed} />
        </div>
        <p className={`mt-3 rounded-xl border px-3 py-2.5 text-sm leading-relaxed ${tone}`}>{diag}</p>
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── Deal scope checklist (M7.5 + Field Guide) ───────────────── */

export const SCOPE_ITEMS = [
  { k: 'unit', q: 'Per video or per campaign?', why: 'A "campaign" can quietly mean 3 videos + stories. Get the exact count.' },
  { k: 'deliverables', q: 'Exact deliverables written down', why: 'Format, length, integration length, number of mentions, CTA wording.' },
  { k: 'platforms', q: 'Which platforms?', why: 'TikTok only? YouTube too? Cross-posting to IG/FB is extra value; price it.' },
  { k: 'exclusivity', q: 'Exclusivity: category, length, platforms', why: 'Blocking a whole category for months costs you other deals. It is billable.' },
  { k: 'attribution', q: 'Attribution window', why: 'How long after posting do conversions count? 7 days vs 30 days changes everything in performance deals.' },
  { k: 'tracking', q: 'Tracking & reporting: who, how, when', why: 'Who provides the link or code, and will you see the dashboard? Test it yourself before posting.' },
  { k: 'payment', q: 'Payment timing & method', why: 'Upfront %, terms after posting, invoice details. Get it in writing.' },
  { k: 'usage', q: 'Usage rights / paid-ads rights', why: 'Can they run your video as their ad? For how long? That is a separate fee.' },
  { k: 'review', q: 'Review rounds & approval timeline', why: 'Cap the revisions (e.g. 1–2 rounds) and set a deadline for their feedback.' },
  { k: 'basefee', q: 'Base fee if performance-based', why: 'Never 100% performance-only without proof the tracking works. Ask for a base fee.' },
] as const

export function DealScope() {
  const [done, setDone] = useLocalState<Record<string, boolean>>('deal-scope', {})
  const n = SCOPE_ITEMS.filter(i => done[i.k]).length
  return (
    <WidgetFrame
      emoji="📝"
      title="Deal scope checklist"
      hint="Before you say yes to any deal: every line answered in writing."
      actions={<button onClick={() => setDone({})} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100"><RotateCcw size={11} /> New deal</button>}
    >
      <Meter value={n} max={SCOPE_ITEMS.length} color={n === SCOPE_ITEMS.length ? 'bg-emerald-500' : 'bg-blood-500'} />
      <p className="mt-1.5 text-xs text-fog-400">{n}/{SCOPE_ITEMS.length} answered {n === SCOPE_ITEMS.length && <span className="font-semibold text-emerald-300">· ready to sign</span>}</p>
      <div className="mt-3 space-y-0.5">
        {SCOPE_ITEMS.map(i => (
          <Check2 key={i.k} checked={!!done[i.k]} onChange={() => setDone(d => ({ ...d, [i.k]: !d[i.k] }))}>
            <span className="font-semibold text-fog-100">{i.q}</span>
            <span className="block text-xs text-fog-400">{i.why}</span>
          </Check2>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── ARG website MVP gate (M8.3) ───────────────── */

export function ArgMvp() {
  const [t, setT] = useState({ ctr: 3, completion: 40, signups: 100 })
  const [a, setA] = useState({ clicks: 0, views: 0, completion: 0, signups: 0 })
  const ctr = a.views > 0 ? (a.clicks / a.views) * 100 : 0
  const checks = [
    { label: 'Click-through from the video', got: `${ctr.toFixed(1)}%`, ok: ctr >= t.ctr, need: `${t.ctr}%` },
    { label: 'Players who finish chapter 1', got: `${a.completion}%`, ok: a.completion >= t.completion, need: `${t.completion}%` },
    { label: 'Email sign-ups', got: `${a.signups}`, ok: a.signups >= t.signups, need: `${t.signups}` },
  ]
  const passed = checks.filter(c => c.ok).length
  const hasData = a.views > 0

  return (
    <WidgetFrame emoji="🕹️" title="ARG MVP gate" hint="Set your targets BEFORE launch (the defaults are placeholders, not benchmarks). Then enter the real numbers from the free chapter.">
      <p className="text-[11px] font-bold uppercase tracking-wider text-fog-400">My targets</p>
      <div className="mt-1 grid grid-cols-3 gap-2">
        <NumberField label="CTR %" value={t.ctr} onChange={n => setT(x => ({ ...x, ctr: n }))} step={0.5} />
        <NumberField label="Completion %" value={t.completion} onChange={n => setT(x => ({ ...x, completion: n }))} />
        <NumberField label="Sign-ups" value={t.signups} onChange={n => setT(x => ({ ...x, signups: n }))} step={10} />
      </div>
      <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-fog-400">Real results (free chapter, one video)</p>
      <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <NumberField label="Video views" value={a.views} onChange={n => setA(x => ({ ...x, views: n }))} step={1000} />
        <NumberField label="Site clicks" value={a.clicks} onChange={n => setA(x => ({ ...x, clicks: n }))} step={10} />
        <NumberField label="Completion %" value={a.completion} onChange={n => setA(x => ({ ...x, completion: n }))} />
        <NumberField label="Sign-ups" value={a.signups} onChange={n => setA(x => ({ ...x, signups: n }))} step={10} />
      </div>
      <ul className="mt-3 space-y-1.5">
        {checks.map(c => (
          <li key={c.label} className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${!hasData ? 'border-ink-600 text-fog-400' : c.ok ? 'border-emerald-500/50 text-emerald-200' : 'border-blood-500/50 text-blood-300'}`}>
            <span>{c.label}</span>
            <span className="font-mono">{hasData ? c.got : '—'} / {c.need}</span>
          </li>
        ))}
      </ul>
      {hasData && (
        <p className="mt-3 rounded-xl border border-ink-600 bg-ink-950 p-3 text-sm leading-relaxed text-fog-100">
          {passed === 3
            ? '✅ Demand is proven. Next: paywall chapter 2, or bundle it into memberships. Then use the click and sign-up data as conversion proof in pitches.'
            : passed === 2
              ? '🟡 Close. Fix the one weak step (the CTA placement, the first screen, or the sign-up ask) and run one more video before building anything paid.'
              : "🔴 Demand isn't proven yet. Don't build the paid product. Change one thing (story, CTA, landing) and re-test with the next video."}
        </p>
      )}
    </WidgetFrame>
  )
}
