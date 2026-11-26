import { RotateCcw } from 'lucide-react'
import { Check2, NumberField, Segmented, WidgetFrame } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

type Mode = 'normal' | 'crunch' | 'experiment'
type Kind = 'tt' | 'yt' | 'ig' | 'work' | 'off'
interface Task { k: Kind; t: string }

const KIND: Record<Kind, string> = {
  tt: 'bg-sky-500/20 text-sky-300',
  yt: 'bg-violet-500/20 text-violet-300',
  ig: 'bg-fuchsia-500/20 text-fuchsia-300',
  work: 'bg-ink-700 text-fog-300',
  off: 'bg-emerald-500/20 text-emerald-300',
}
const KIND_LABEL: Record<Kind, string> = { tt: 'TikTok', yt: 'YouTube', ig: 'IG', work: 'Work', off: 'Off' }

const PLANS: Record<Mode, { name: string; target: string; rules: string[]; days: [string, Task[]][] }> = {
  normal: {
    name: 'Normal week',
    target: '6 TikTok · 1 YouTube · 5 IG',
    rules: ['Two lanes only: Shorts buffer + one 10–15 min long-form.', 'Every Short points to the matching long-form.', 'One real day off.'],
    days: [
      ['Mon', [{ k: 'work', t: 'Research + script Lane 2 (beat sheet the editor can follow)' }, { k: 'tt', t: 'TikTok #1 from buffer' }]],
      ['Tue', [{ k: 'work', t: 'Record Lane 2 long-form' }, { k: 'tt', t: 'TikTok #2' }, { k: 'ig', t: 'IG #1 (repurpose)' }]],
      ['Wed', [{ k: 'work', t: 'Half day: batch-record ~8 Shorts → buffer' }, { k: 'ig', t: 'IG #2' }]],
      ['Thu', [{ k: 'work', t: 'Edit / hand off long-form · 3 title + thumbnail options' }, { k: 'tt', t: 'TikTok #3' }, { k: 'ig', t: 'IG #3' }]],
      ['Fri', [{ k: 'yt', t: 'Publish long-form' }, { k: 'tt', t: 'TikTok #4 with CTA to the long-form' }, { k: 'ig', t: 'IG #4' }, { k: 'work', t: '20 min: reply to comments' }]],
      ['Sat', [{ k: 'tt', t: 'TikTok #5 + #6' }, { k: 'ig', t: 'IG #5 ("me" content)' }, { k: 'work', t: '30 min: weekly scorecard + research loop' }]],
      ['Sun', [{ k: 'off', t: 'Day off. Phone notifications off.' }]],
    ],
  },
  crunch: {
    name: 'Crunch week (minimum)',
    target: '3 TikTok · 1 YouTube',
    rules: ['Post from the buffer; record nothing new unless the buffer is empty.', 'Long-form capped at ~10 min, using the beat template.', 'No epics, no new formats, no new pitches (follow-ups only).'],
    days: [
      ['Mon', [{ k: 'work', t: 'Script Lane 2 from the beat template (10 min cap)' }, { k: 'tt', t: 'TikTok #1 from buffer' }]],
      ['Tue', [{ k: 'work', t: 'Record long-form in one block' }]],
      ['Wed', [{ k: 'work', t: 'Edit with template or hand off' }, { k: 'tt', t: 'TikTok #2 from buffer' }]],
      ['Thu', [{ k: 'off', t: 'Recovery: no recording' }]],
      ['Fri', [{ k: 'yt', t: 'Publish long-form' }, { k: 'tt', t: 'TikTok #3 with CTA' }]],
      ['Sat', [{ k: 'work', t: '15 min: scorecard only' }]],
      ['Sun', [{ k: 'off', t: 'Day off' }]],
    ],
  },
  experiment: {
    name: 'Experiment: 2 long + 1 Short/day',
    target: '7 Shorts · 2 YouTube (6-week test)',
    rules: ['Run for 6 weeks, then review on a fixed date.', 'Quality gate: if long-form retention falls below your baseline 2 weeks in a row, drop back to the normal week.', 'Change nothing else during the test.'],
    days: [
      ['Mon', [{ k: 'work', t: 'Script long-form A' }, { k: 'tt', t: 'Short' }]],
      ['Tue', [{ k: 'work', t: 'Record long-form A + batch Shorts' }, { k: 'tt', t: 'Short' }]],
      ['Wed', [{ k: 'yt', t: 'Publish long-form A' }, { k: 'work', t: 'Script long-form B' }, { k: 'tt', t: 'Short (CTA → A)' }]],
      ['Thu', [{ k: 'work', t: 'Record long-form B' }, { k: 'tt', t: 'Short' }]],
      ['Fri', [{ k: 'work', t: 'Edit / hand off B' }, { k: 'tt', t: 'Short' }]],
      ['Sat', [{ k: 'yt', t: 'Publish long-form B' }, { k: 'tt', t: 'Short (CTA → B)' }, { k: 'work', t: 'Quality check: retention vs baseline' }]],
      ['Sun', [{ k: 'off', t: 'Day off (Short scheduled from buffer)' }, { k: 'tt', t: 'Short (scheduled)' }]],
    ],
  },
}

export function WeeklyPlanner() {
  const [mode, setMode] = useLocalState<Mode>('planner-mode', 'normal')
  const [done, setDone] = useLocalState<Record<string, boolean>>('planner-done', {})
  const [buffer, setBuffer] = useLocalState<number>('planner-buffer', 6)
  const plan = PLANS[mode]

  const all = plan.days.flatMap(([d, ts]) => ts.map((t, i) => ({ id: `${mode}:${d}:${i}`, ...t })))
  const count = (k: Kind) => all.filter(t => t.k === k).length
  const doneCount = all.filter(t => done[t.id]).length
  const bufferWeeks = buffer / Math.max(1, count('tt'))

  return (
    <WidgetFrame
      emoji="🗓️"
      title="Weekly Planner"
      hint="Pick the week you are actually having. Tick tasks as you go (saved on this device)."
      actions={<button onClick={() => setDone(d => Object.fromEntries(Object.entries(d).filter(([k]) => !k.startsWith(mode + ':'))))} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100"><RotateCcw size={11} /> New week</button>}
    >
      <Segmented value={mode} onChange={setMode} options={[{ value: 'normal', label: 'Normal' }, { value: 'crunch', label: 'Crunch' }, { value: 'experiment', label: 'Experiment' }]} />

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-fog-100">{plan.target}</span>
        <span className="text-fog-500">·</span>
        {(['tt', 'yt', 'ig'] as Kind[]).map(k => count(k) > 0 && (
          <span key={k} className={`rounded px-1.5 py-0.5 ${KIND[k]}`}>{count(k)} {KIND_LABEL[k]}</span>
        ))}
        <span className="ml-auto font-mono text-fog-400">{doneCount}/{all.length} done</span>
      </div>

      <ul className="mt-3 space-y-1 text-xs text-fog-300">
        {plan.rules.map(r => <li key={r} className="flex gap-1.5"><span className="text-blood-400">▸</span>{r}</li>)}
      </ul>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {plan.days.map(([day, tasks]) => (
          <div key={day} className="rounded-xl border border-ink-700 bg-ink-900 p-2">
            <p className="mb-1 px-2 text-[11px] font-black uppercase tracking-wider text-fog-400">{day}</p>
            {tasks.map((t, i) => {
              const id = `${mode}:${day}:${i}`
              return (
                <Check2 key={id} checked={!!done[id]} onChange={() => setDone(d => ({ ...d, [id]: !d[id] }))}>
                  <span className={`mr-1.5 rounded px-1 text-[10px] font-bold ${KIND[t.k]}`}>{KIND_LABEL[t.k]}</span>
                  {t.t}
                </Check2>
              )
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 grid items-end gap-3 rounded-xl border border-ink-600 bg-ink-950 p-3 sm:grid-cols-2">
        <NumberField label="Finished Shorts sitting in the buffer" value={buffer} onChange={setBuffer} />
        <p className={`text-sm font-semibold ${bufferWeeks >= 1 ? 'text-emerald-300' : 'text-amber-300'}`}>
          ≈ {bufferWeeks.toFixed(1)} weeks of Shorts.{' '}
          <span className="font-normal text-fog-400">{bufferWeeks >= 2 ? 'Safe: you could survive a bad week.' : bufferWeeks >= 1 ? 'OK. Aim for 2 weeks.' : 'Thin. Batch-record before anything else.'}</span>
        </p>
      </div>
    </WidgetFrame>
  )
}
