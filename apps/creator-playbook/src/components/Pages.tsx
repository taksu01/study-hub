import { useState } from 'react'
import { ArrowRight, BookOpen, Compass, PlayCircle, RotateCcw, Wrench } from 'lucide-react'
import { MODULES, TOTAL_LESSONS, TOTAL_MODULES, findLessonMeta } from '../data/curriculum'
import { PROFILE, formatCount } from '../data/profile'
import type { NavigateFn } from '../types'
import { useProgress } from '../hooks/useProgress'
import { useLocalState } from '../hooks/useLocalState'
import { MOD_BAR, MOD_TEXT } from '../lib/theme'
import { GUIDE_PAGES } from '../content/guide'
import { GLOSSARY } from '../content/glossary'
import { TOOLS, WIDGETS, type WidgetId } from './widgets'
import { Check2 } from './ui'

function PageShell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-4xl px-4 py-8 pt-16 sm:px-6 lg:pt-10">{children}</div>
}

/* ───────────────── Home ───────────────── */

export function HomePage({ onNavigate }: { onNavigate: NavigateFn }) {
  const { getStatus, getModuleProgress, completedCount, lastVisited } = useProgress()
  let resume: { moduleId: string; lessonId: string; title: string } | null = null
  if (lastVisited) {
    const [mId, lId] = lastVisited.split('/')
    const meta = findLessonMeta(mId, lId)
    if (meta) resume = { moduleId: mId, lessonId: lId, title: meta.lesson.title }
  }
  if (!resume) {
    outer: for (const m of MODULES) for (const l of m.lessons) if (getStatus(m.id, l.id) !== 'completed') { resume = { moduleId: m.id, lessonId: l.id, title: l.title }; break outer }
  }
  const pct = Math.round((completedCount / TOTAL_LESSONS) * 100)

  return (
    <PageShell>
      <header className="relative overflow-hidden rounded-3xl border border-blood-700/40 bg-gradient-to-br from-blood-900/80 via-ink-850 to-ink-900 p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blood-500/20 blur-3xl" />
        <p className="relative text-[11px] font-bold uppercase tracking-[0.2em] text-blood-300">Course · Field guide</p>
        <h1 className="relative mt-3 text-2xl font-bold leading-tight text-fog-100 sm:text-4xl">
          The Creator Playbook
          <span className="block text-fog-400">for a storyteller who hosts the rabbit hole.</span>
        </h1>
        <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-fog-300 sm:text-base">
          {TOTAL_LESSONS} lessons across {TOTAL_MODULES} modules, from the funnel to the deal sheet. Every example is about my
          channel. Study it once, then come back before you film, pitch, or plan.
        </p>
        <div className="relative mt-6 flex flex-wrap gap-2.5">
          {resume && (
            <button onClick={() => onNavigate({ type: 'lesson', moduleId: resume.moduleId, lessonId: resume.lessonId })} className="flex items-center gap-2 rounded-xl bg-blood-500 px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-blood-400">
              <PlayCircle size={16} /> {completedCount > 0 ? `Continue: ${resume.title}` : 'Start the course'}
            </button>
          )}
          <button onClick={() => onNavigate({ type: 'guide' })} className="flex items-center gap-2 rounded-xl border border-fog-500/40 bg-white/5 px-4 py-2.5 text-sm font-semibold text-fog-100 hover:bg-white/10">
            <Compass size={15} /> Field Guide
          </button>
          <button onClick={() => onNavigate({ type: 'tools' })} className="flex items-center gap-2 rounded-xl border border-fog-500/40 bg-white/5 px-4 py-2.5 text-sm font-semibold text-fog-100 hover:bg-white/10">
            <Wrench size={15} /> Tools
          </button>
        </div>
        {completedCount > 0 && (
          <div className="relative mt-5 flex items-center gap-3">
            <div className="h-1.5 max-w-xs flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-blood-400" style={{ width: `${pct}%` }} /></div>
            <span className="text-xs tabular-nums text-fog-400">{completedCount}/{TOTAL_LESSONS} · {pct}%</span>
          </div>
        )}
      </header>

      <section className="mt-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-fog-500">Channel snapshot · public numbers</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PROFILE.stats.map(s => (
            <div key={s.platform} className="rounded-xl border border-ink-700 bg-ink-850 p-3">
              <p className="text-[11px] font-semibold text-fog-400">{s.platform}</p>
              <p className="font-mono text-xl font-bold text-fog-100">~{formatCount(s.followers)}</p>
              <p className="text-[10px] text-fog-500">{s.unit} · as of {s.asOf}</p>
              <p className="mt-1 text-[11px] leading-snug text-fog-400">{s.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {MODULES.map(m => {
          const p = getModuleProgress(m.id, m.lessons.length)
          return (
            <div key={m.id} className="flex min-w-0 flex-col rounded-2xl border border-ink-700 bg-ink-850 p-5">
              <div className="mb-1 flex items-start justify-between gap-2">
                <p className={`text-[11px] font-bold uppercase tracking-widest ${MOD_TEXT[m.color]}`}>{m.icon} Module {m.number}</p>
                <span className="text-[10px] tabular-nums text-fog-500">{p}%</span>
              </div>
              <h2 className="text-base font-bold text-fog-100">{m.title}</h2>
              <p className="mb-3 mt-1 text-xs leading-relaxed text-fog-400">{m.tagline}</p>
              <div className="mb-4 flex-1 space-y-0.5">
                {m.lessons.map(l => {
                  const st = getStatus(m.id, l.id)
                  return (
                    <button key={l.id} onClick={() => onNavigate({ type: 'lesson', moduleId: m.id, lessonId: l.id })} className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-ink-800">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${st === 'completed' ? 'bg-emerald-500' : st === 'in-progress' ? 'bg-blood-400' : 'bg-ink-600'}`} />
                      <span className="flex-1 truncate text-xs text-fog-300">{l.title}</span>
                      <span className="shrink-0 text-[10px] text-fog-500">{l.duration}</span>
                      <ArrowRight size={11} className="shrink-0 text-ink-600 group-hover:text-blood-400" />
                    </button>
                  )
                })}
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-ink-700"><div className={`h-full rounded-full ${MOD_BAR[m.color]}`} style={{ width: `${p}%` }} /></div>
            </div>
          )
        })}
      </section>
    </PageShell>
  )
}

/* ───────────────── Tools ───────────────── */

export function ToolsPage({ onNavigate }: { onNavigate: NavigateFn }) {
  return (
    <PageShell>
      <h1 className="text-2xl font-bold text-fog-100">🛠️ Tools</h1>
      <p className="mt-1 text-sm text-fog-400">Small client-side tools. Anything you type stays in this browser.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {TOOLS.map(t => (
          <button key={t.id} onClick={() => onNavigate({ type: 'tool', toolId: t.id })} className="min-w-0 rounded-2xl border border-ink-700 bg-ink-850 p-4 text-left hover:border-blood-600">
            <p className="text-2xl">{t.emoji}</p>
            <p className="mt-2 text-sm font-bold text-fog-100">{t.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-fog-400">{t.blurb}</p>
          </button>
        ))}
      </div>
    </PageShell>
  )
}

export function ToolPage({ toolId, onNavigate }: { toolId: string; onNavigate: NavigateFn }) {
  const t = TOOLS.find(x => x.id === toolId)
  if (!t) return null
  const W = WIDGETS[t.id]
  const meta = findLessonMeta(t.lesson[0], t.lesson[1])
  return (
    <PageShell>
      <button onClick={() => onNavigate({ type: 'tools' })} className="mb-2 text-xs text-fog-400 hover:text-fog-100">← All tools</button>
      <h1 className="mb-4 text-xl font-bold text-fog-100">{t.emoji} {t.name}</h1>
      <W />
      {meta && (
        <button onClick={() => onNavigate({ type: 'lesson', moduleId: t.lesson[0], lessonId: t.lesson[1] })} className="mt-4 flex items-center gap-1.5 text-xs text-fog-400 hover:text-fog-100">
          <BookOpen size={12} /> Taught in: {meta.lesson.title}
        </button>
      )}
    </PageShell>
  )
}

/* ───────────────── Field Guide ───────────────── */

export function GuideIndex({ onNavigate }: { onNavigate: NavigateFn }) {
  return (
    <PageShell>
      <h1 className="text-2xl font-bold text-fog-100">🧭 Field Guide</h1>
      <p className="mt-1 text-sm text-fog-400">Open on your phone right before you film, publish, plan or sign.</p>
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {[...GUIDE_PAGES, { id: 'glossary', emoji: '📖', title: 'Glossary', blurb: `${GLOSSARY.length} terms, from TOFU to usage rights.` }].map(g => (
          <button key={g.id} onClick={() => onNavigate({ type: 'guide-page', pageId: g.id })} className="flex items-center gap-3 rounded-2xl border border-ink-700 bg-ink-850 p-4 text-left hover:border-blood-600">
            <span className="text-2xl">{g.emoji}</span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-fog-100">{g.title}</span>
              <span className="block text-xs text-fog-400">{g.blurb}</span>
            </span>
          </button>
        ))}
      </div>
    </PageShell>
  )
}

function Glossary({ onNavigate }: { onNavigate: NavigateFn }) {
  const [q, setQ] = useState('')
  const list = GLOSSARY.filter(t => !q || `${t.term} ${t.def}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.term.localeCompare(b.term))
  return (
    <>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter terms…" className="mb-4 w-full rounded-lg border border-ink-600 bg-ink-950 px-3 py-2 text-sm text-fog-100 placeholder:text-fog-500 outline-none focus:border-fog-400" />
      <dl className="space-y-2">
        {list.map(t => (
          <div key={t.term} className="rounded-xl border border-ink-700 bg-ink-850 p-3">
            <dt className="text-sm font-bold text-fog-100">{t.term}</dt>
            <dd className="mt-0.5 text-sm leading-relaxed text-fog-300">{t.def}</dd>
            {t.see && (
              <button onClick={() => onNavigate({ type: 'lesson', moduleId: t.see![0], lessonId: t.see![1] })} className="mt-1 text-[11px] text-blood-300 hover:text-fog-100">
                → {findLessonMeta(t.see[0], t.see[1])?.lesson.title}
              </button>
            )}
          </div>
        ))}
      </dl>
    </>
  )
}

function Checklist({ pageId, items }: { pageId: string; items: { item: string; detail?: string }[] }) {
  const [ticks, setTicks] = useLocalState<Record<string, boolean[]>>('guide-ticks', {})
  const mine = ticks[pageId] ?? []
  const n = items.filter((_, i) => mine[i]).length
  return (
    <div className="rounded-2xl border border-ink-700 bg-ink-850 p-2">
      <div className="flex items-center justify-between px-2 py-1.5">
        <span className="text-xs tabular-nums text-fog-400">{n}/{items.length}</span>
        <button onClick={() => setTicks(t => ({ ...t, [pageId]: [] }))} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100"><RotateCcw size={11} /> Reset</button>
      </div>
      {items.map((c, i) => (
        <Check2 key={i} checked={!!mine[i]} onChange={() => setTicks(t => { const a = [...(t[pageId] ?? [])]; a[i] = !a[i]; return { ...t, [pageId]: a } })}>
          <span className="font-medium text-fog-100">{c.item}</span>
          {c.detail && <span className="block text-xs text-fog-400">{c.detail}</span>}
        </Check2>
      ))}
    </div>
  )
}

export function GuidePageView({ pageId, onNavigate }: { pageId: string; onNavigate: NavigateFn }) {
  const page = GUIDE_PAGES.find(p => p.id === pageId)
  const title = page ? `${page.emoji} ${page.title}` : '📖 Glossary'
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 pt-16 lg:pt-10">
      <button onClick={() => onNavigate({ type: 'guide' })} className="mb-3 text-xs text-fog-400 hover:text-fog-100">← Field Guide</button>
      <h1 className="text-xl font-bold text-fog-100 sm:text-2xl">{title}</h1>
      {page && <p className="mb-4 mt-1 text-sm text-fog-400">{page.blurb}</p>}
      {!page && <div className="mt-4"><Glossary onNavigate={onNavigate} /></div>}
      {page?.checklist && <Checklist pageId={page.id} items={page.checklist} />}
      {page?.loop && (
        <ol className="space-y-1.5">
          {page.loop.map((s, i) => (
            <li key={i} className="flex gap-3 rounded-xl border border-ink-700 bg-ink-850 p-3">
              <span className="w-20 shrink-0 text-[11px] font-bold uppercase tracking-wider text-blood-300">{s.when}</span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fog-100">{s.item}</span>
                {s.detail && <span className="block text-xs text-fog-400">{s.detail}</span>}
              </span>
            </li>
          ))}
        </ol>
      )}
      {page?.notes && <ul className="mt-3 space-y-1 text-xs text-fog-400">{page.notes.map(n => <li key={n}>▸ {n}</li>)}</ul>}
      {page?.widget && (() => { const W = WIDGETS[page.widget as WidgetId]; return <W /> })()}
    </div>
  )
}
