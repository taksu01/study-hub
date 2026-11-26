import { useState } from 'react'
import { RotateCcw, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'
import { WidgetFrame } from '../ui'
import { STAGES, type Stage } from '../../lib/theme'
import { useLocalState } from '../../hooks/useLocalState'

interface Item {
  id: string
  emoji: string
  label: string
  /** best answer */
  answer: Stage
  /** also defensible */
  alsoOk?: Stage[]
  why: string
  planned?: boolean
}

const ITEMS: Item[] = [
  { id: 'jangan', emoji: '🚫', label: '"JANGAN ___" Shorts', answer: 'tofu', why: 'Rule-format Shorts are built to stop strangers mid-scroll. Pure reach. Their job ends when they hand the viewer to something deeper.' },
  { id: 'ghost', emoji: '👻', label: 'Funny ghost-hunting clips', answer: 'tofu', why: 'Fast, self-contained dopamine. Great for reach, but they build little trust on their own: nobody comes back for a clip, they come back for the host.' },
  { id: 'ted', emoji: '🕳️', label: 'Ted the Caver TikTok parts', answer: 'tofu', alsoOk: ['mofu'], why: 'Part 1 is TOFU. But viewers who come back for Part 5 already trust you, so a series slides toward MOFU. Serialized TikTok is the bridge.' },
  { id: 'cast', emoji: '🧑‍🤝‍🧑', label: 'Shorts with the recurring cast (Rendi, Agus, Jessica, Sinta)', answer: 'tofu', alsoOk: ['mofu'], why: 'Distributed like any Short (TOFU), but a returning cast builds familiarity: people start watching *for* Rendi. That is the start of MOFU.' },
  { id: 'arg', emoji: '🧵', label: '10–15 min ARG retelling on YouTube', answer: 'mofu', why: 'Ten minutes with me guiding the rabbit hole is where trust is built. This is also where most long-form revenue comes from.' },
  { id: 'series', emoji: '📼', label: 'Multi-part long-form series', answer: 'mofu', why: 'Serialized long-form trains returning viewers, the most valuable audience you have.' },
  { id: 'ig-me', emoji: '🪞', label: 'IG "me" content (set, process, life)', answer: 'mofu', why: 'People who follow the person, not just the format, are the ones who stay when a format dies.' },
  { id: 'comments', emoji: '💬', label: 'Replying to comments & community posts', answer: 'mofu', why: 'Conversation turns a viewer into a regular. It is low effort and high trust.' },
  { id: 'sponsor', emoji: '🤝', label: 'Sponsor integration woven into a story', answer: 'bofu', why: 'The moment trust is spent on an action that pays: a click, an install, a purchase.' },
  { id: 'affiliate', emoji: '🔗', label: 'Affiliate link in description / pinned comment', answer: 'bofu', why: 'Direct conversion. Only as good as its tracking, so always test your own link first.' },
  { id: 'members', emoji: '🔑', label: 'Memberships: early-access stories', answer: 'bofu', planned: true, why: 'Fans pay you directly. This BOFU lane doesn\'t depend on a brand saying yes.' },
  { id: 'argsite', emoji: '🕹️', label: 'ARG text-adventure website', answer: 'bofu', alsoOk: ['mofu'], planned: true, why: 'Paid chapters are BOFU. The free MVP chapter plus an email sign-up is MOFU you *own*, so either answer is defensible.' },
]

type Placement = Record<string, Stage | undefined>

export function FunnelMapper() {
  const [placed, setPlaced] = useLocalState<Placement>('funnel-mapper', {})
  const [picked, setPicked] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [dragOver, setDragOver] = useState<Stage | null>(null)

  const place = (id: string, stage: Stage | undefined) => {
    setPlaced(p => ({ ...p, [id]: stage }))
    setPicked(null)
    setChecked(false)
  }

  const unplaced = ITEMS.filter(i => !placed[i.id])
  const allPlaced = unplaced.length === 0
  const inStage = (s: Stage) => ITEMS.filter(i => placed[i.id] === s)

  const verdict = (i: Item) => {
    const p = placed[i.id]
    if (p === i.answer) return 'right'
    if (p && i.alsoOk?.includes(p)) return 'ok'
    return 'wrong'
  }
  const score = ITEMS.filter(i => verdict(i) !== 'wrong').length

  // Gap analysis on the user's own placement
  const gaps: { tone: 'warn' | 'ok'; text: string }[] = []
  const t = inStage('tofu').length, m = inStage('mofu').length, b = inStage('bofu')
  if (allPlaced) {
    if (m < 3) gaps.push({ tone: 'warn', text: 'Thin middle: reach with nowhere to go. Shorts viewers need somewhere to land that builds trust.' })
    if (b.length === 0) gaps.push({ tone: 'warn', text: 'No BOFU at all: nothing converts. Views without a conversion path cap your income at AdSense.' })
    const liveOwned = b.filter(i => !i.planned && (i.id === 'members' || i.id === 'argsite'))
    const liveBofu = b.filter(i => !i.planned)
    if (liveBofu.length > 0 && liveOwned.length === 0)
      gaps.push({ tone: 'warn', text: `Every BOFU item that is live today (${liveBofu.map(i => i.label.split(' ')[0]).join(', ')}) depends on a brand saying yes. The owned lanes (memberships, ARG site) are still "planned": that is the gap Module 8 closes.` })
    if (t > m * 2) gaps.push({ tone: 'ok', text: `TOFU-heavy (${t} vs ${m} MOFU). That's fine for a TikTok-led channel, as long as every Short carries a CTA into MOFU.` })
  }

  const chip = (i: Item, inBucket: boolean) => {
    const v = checked && placed[i.id] ? verdict(i) : null
    return (
      <button
        key={i.id}
        draggable
        onDragStart={e => e.dataTransfer.setData('text/plain', i.id)}
        onClick={() => (inBucket ? place(i.id, undefined) : setPicked(picked === i.id ? null : i.id))}
        title={inBucket ? 'Tap to send back' : 'Tap, then tap a stage'}
        className={`flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs leading-snug transition-colors ${
          picked === i.id ? 'border-blood-400 bg-blood-900/50 text-fog-100' : 'border-ink-600 bg-ink-900 text-fog-200 hover:border-fog-400'
        } ${v === 'wrong' ? 'border-blood-500/80' : v ? 'border-emerald-500/60' : ''}`}
      >
        <span className="text-sm">{i.emoji}</span>
        <span className="min-w-0 flex-1">
          {i.label}
          {i.planned && <span className="ml-1 rounded bg-ink-700 px-1 text-[10px] text-fog-400">planned</span>}
        </span>
        {v === 'right' && <CheckCircle2 size={13} className="shrink-0 text-emerald-400" />}
        {v === 'ok' && <CheckCircle2 size={13} className="shrink-0 text-amber-300" />}
        {v === 'wrong' && <XCircle size={13} className="shrink-0 text-blood-400" />}
      </button>
    )
  }

  return (
    <WidgetFrame
      emoji="🔻"
      title="Funnel Mapper"
      hint="Drag each content type into a stage, or tap it and then tap the stage. Tap a placed item to send it back."
      actions={
        <button onClick={() => { setPlaced({}); setChecked(false); setPicked(null) }} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100">
          <RotateCcw size={11} /> Reset
        </button>
      }
    >
      {unplaced.length > 0 && (
        <div className="mb-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-fog-400">My content · {unplaced.length} left</p>
          <div className="grid gap-1.5 sm:grid-cols-2">{unplaced.map(i => chip(i, false))}</div>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-3">
        {(Object.keys(STAGES) as Stage[]).map(s => {
          const st = STAGES[s]
          return (
            <div
              key={s}
              onDragOver={e => { e.preventDefault(); setDragOver(s) }}
              onDragLeave={() => setDragOver(null)}
              onDrop={e => { e.preventDefault(); setDragOver(null); const id = e.dataTransfer.getData('text/plain'); if (id) place(id, s) }}
              onClick={() => picked && place(picked, s)}
              className={`min-h-28 rounded-xl border-2 border-dashed p-2.5 transition-colors ${st.border} ${st.bg} ${
                dragOver === s || picked ? 'border-solid' : ''
              } ${picked ? 'cursor-pointer' : ''}`}
            >
              <p className={`text-xs font-black tracking-wider ${st.text}`}>{st.label}</p>
              <p className="mb-2 text-[11px] text-fog-400">{st.long.split(' · ')[1]}</p>
              <div className="space-y-1.5" onClick={e => e.stopPropagation()}>
                {inStage(s).map(i => chip(i, true))}
              </div>
              {picked && <p className="mt-2 text-center text-[11px] text-fog-400">Tap here to place</p>}
            </div>
          )
        })}
      </div>

      {allPlaced && !checked && (
        <button onClick={() => setChecked(true)} className="mt-4 w-full rounded-xl bg-blood-500 py-2.5 text-sm font-semibold text-white hover:bg-blood-400">
          Check my map
        </button>
      )}

      {checked && (
        <div className="mt-4 space-y-3">
          <p className="text-sm font-semibold text-fog-100">
            {score}/{ITEMS.length} defensible
            <span className="ml-2 text-xs font-normal text-fog-400">(amber tick = also defensible)</span>
          </p>
          <div className="space-y-1.5">
            {ITEMS.map(i => (
              <details key={i.id} className="rounded-lg border border-ink-700 bg-ink-900 px-3 py-2">
                <summary className="cursor-pointer text-xs text-fog-200">
                  {i.emoji} {i.label} → <span className={STAGES[i.answer].text}>{STAGES[i.answer].label}</span>
                  {verdict(i) === 'wrong' && <span className="ml-1 text-blood-300">(you: {placed[i.id] ? STAGES[placed[i.id]!].label : '—'})</span>}
                </summary>
                <p className="mt-1.5 text-xs leading-relaxed text-fog-300">{i.why.replace(/\*/g, '')}</p>
              </details>
            ))}
          </div>
          {gaps.length > 0 && (
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-fog-400">Gaps in this map</p>
              {gaps.map((g, k) => (
                <p key={k} className={`flex gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed ${g.tone === 'warn' ? 'border-amber-500/40 bg-amber-950/30 text-amber-100' : 'border-ink-600 bg-ink-900 text-fog-200'}`}>
                  <AlertTriangle size={13} className="mt-0.5 shrink-0" /> {g.text}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </WidgetFrame>
  )
}
