import { AlertTriangle, CheckCircle2, ExternalLink, Lightbulb, MapPin, Radio, Sparkles, XCircle, Diamond, KeyRound } from 'lucide-react'
import type { Block, ClaimKind, Script, Source } from '../../content/types'
import { rich } from '../../lib/rich'
import { WIDGETS } from '../widgets'

export function P({ text }: { text: string }) {
  return <p className="text-[15px] leading-relaxed text-fog-200">{rich(text)}</p>
}

const CLAIM_STYLE: Record<ClaimKind, { label: string; icon: React.ReactNode; wrap: string; chip: string }> = {
  principle: {
    label: 'Principle',
    icon: <Diamond size={11} />,
    wrap: 'border-fog-500/40 bg-ink-800/60',
    chip: 'bg-fog-500/20 text-fog-200',
  },
  mechanic: {
    label: 'Platform mechanic',
    icon: <Radio size={11} />,
    wrap: 'border-sky-500/40 bg-sky-950/30',
    chip: 'bg-sky-500/20 text-sky-200',
  },
  mydata: {
    label: 'My data',
    icon: <MapPin size={11} />,
    wrap: 'border-blood-500/50 bg-blood-900/40',
    chip: 'bg-blood-500/25 text-blood-300',
  },
}

function Sources({ sources }: { sources: Source[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
      {sources.map(s => (
        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] text-sky-300/90 hover:text-sky-200">
          <ExternalLink size={10} /> {s.label}
        </a>
      ))}
    </div>
  )
}

export function Claim({ kind, text, asOf, sources, believed }: Extract<Block, { t: 'claim' }>) {
  const s = CLAIM_STYLE[kind]
  return (
    <div className={`rounded-xl border px-3.5 py-3 ${s.wrap} ${believed ? 'border-dashed' : ''}`}>
      <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
        <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${s.chip}`}>
          {s.icon} {s.label}
        </span>
        {asOf && <span className="text-[10px] font-medium text-fog-400">as of {asOf}</span>}
        {believed && (
          <span className="rounded-md bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
            Believed · community observation
          </span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-fog-200">{rich(text)}</p>
      {sources && sources.length > 0 && <Sources sources={sources} />}
    </div>
  )
}

function ScriptLines({ script, tone }: { script: Script; tone: 'bad' | 'good' | 'neutral' }) {
  const color = tone === 'bad' ? 'text-fog-300' : tone === 'good' ? 'text-fog-100' : 'text-fog-100'
  return (
    <div>
      {script.label && <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-fog-400">{script.label}</p>}
      <div className="space-y-1">
        {script.lines.map((l, i) => (
          <p key={i} lang="id" className={`border-l-2 pl-2.5 text-sm italic leading-relaxed ${color} ${tone === 'bad' ? 'border-blood-700' : tone === 'good' ? 'border-emerald-500/60' : 'border-fog-500'}`}>
            {l}
          </p>
        ))}
      </div>
      {script.note && <p className="mt-1.5 text-xs text-fog-400">{rich(script.note)}</p>}
    </div>
  )
}

/** The visually distinct "My example" box: red-lit, like the set. */
export function MyExample({ title, text, bad, good, takeaway }: Extract<Block, { t: 'example' }>) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-blood-600/50 bg-gradient-to-br from-blood-900/70 via-ink-850 to-ink-850">
      <div className="pointer-events-none absolute -top-16 -left-10 h-40 w-40 rounded-full bg-blood-500/20 blur-3xl" />
      <div className="relative p-4 sm:p-5">
        <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-blood-300">
          🎬 My example
        </p>
        <p className="text-base font-bold text-fog-100">{title}</p>
        {text && <p className="mt-1.5 text-sm leading-relaxed text-fog-200">{rich(text)}</p>}
        {(bad || good) && (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {bad && (
              <div className="rounded-xl border border-blood-700/60 bg-ink-950/60 p-3">
                <p className="mb-2 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blood-300">
                  <XCircle size={12} /> Weak
                </p>
                <ScriptLines script={bad} tone="bad" />
              </div>
            )}
            {good && (
              <div className="rounded-xl border border-emerald-600/40 bg-ink-950/60 p-3">
                <p className="mb-2 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 size={12} /> Strong
                </p>
                <ScriptLines script={good} tone="good" />
              </div>
            )}
          </div>
        )}
        {takeaway && (
          <p className="mt-3 flex items-start gap-1.5 text-sm text-fog-100">
            <Sparkles size={14} className="mt-0.5 shrink-0 text-blood-300" />
            <span>{rich(takeaway)}</span>
          </p>
        )}
      </div>
    </div>
  )
}

const CALLOUT = {
  tip: { icon: <Lightbulb size={14} />, cls: 'border-teal-500/40 bg-teal-950/30 text-teal-200' },
  warn: { icon: <AlertTriangle size={14} />, cls: 'border-amber-500/40 bg-amber-950/30 text-amber-200' },
  key: { icon: <KeyRound size={14} />, cls: 'border-fog-400/40 bg-ink-800 text-fog-100' },
}

export function Callout({ tone, title, text }: Extract<Block, { t: 'callout' }>) {
  const c = CALLOUT[tone]
  return (
    <div className={`rounded-xl border px-3.5 py-3 ${c.cls}`}>
      {title && (
        <p className="mb-1 flex items-center gap-1.5 text-sm font-semibold">
          {c.icon} {title}
        </p>
      )}
      <p className="text-sm leading-relaxed text-fog-200">{rich(text)}</p>
    </div>
  )
}

export function Table({ head, rows, caption }: Extract<Block, { t: 'table' }>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-ink-700">
      <table className="w-full min-w-[440px] text-left text-sm">
        <thead className="bg-ink-800 text-[11px] uppercase tracking-wider text-fog-400">
          <tr>{head.map(h => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-ink-700 align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-3 py-2 leading-snug ${j === 0 ? 'font-medium text-fog-100' : 'text-fog-300'}`}>{rich(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <p className="border-t border-ink-700 px-3 py-2 text-xs text-fog-400">{rich(caption)}</p>}
    </div>
  )
}

export function Steps({ items }: Extract<Block, { t: 'steps' }>) {
  return (
    <ol className="space-y-0">
      {items.map((s, i) => (
        <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
          {i < items.length - 1 && <span className="absolute left-[13px] top-7 bottom-0 w-px bg-ink-600" />}
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blood-600/60 bg-blood-900/60 text-xs font-bold text-blood-300">
            {i + 1}
          </span>
          <div className="pt-0.5">
            <p className="text-sm font-semibold text-fog-100">{rich(s.label)}</p>
            {s.detail && <p className="mt-0.5 text-sm leading-relaxed text-fog-300">{rich(s.detail)}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function RenderBlock({ block }: { block: Block }) {
  switch (block.t) {
    case 'p':
      return <P text={block.text} />
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag className={`space-y-1.5 pl-5 text-[15px] leading-relaxed text-fog-200 ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-blood-400`}>
          {block.items.map((it, i) => <li key={i}>{rich(it)}</li>)}
        </Tag>
      )
    }
    case 'claim':
      return <Claim {...block} />
    case 'example':
      return <MyExample {...block} />
    case 'table':
      return <Table {...block} />
    case 'steps':
      return <Steps {...block} />
    case 'callout':
      return <Callout {...block} />
    case 'script':
      return (
        <div className="rounded-xl border border-ink-700 bg-ink-950/60 p-3.5">
          <ScriptLines script={block.script} tone="neutral" />
        </div>
      )
    case 'widget': {
      const W = WIDGETS[block.id]
      return <W />
    }
  }
}
