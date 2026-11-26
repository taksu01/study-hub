import { useEffect } from 'react'
import { CheckCircle, ChevronLeft, ChevronRight, Circle, Clock, Square, SquareCheck, Zap } from 'lucide-react'
import type { NavigateFn } from '../../types'
import type { LessonContent } from '../../content/types'
import { findLessonMeta, prevNext } from '../../data/curriculum'
import { useProgress } from '../../hooks/useProgress'
import { useLocalState } from '../../hooks/useLocalState'
import { MOD_BG, MOD_BORDER, MOD_TEXT } from '../../lib/theme'
import { rich } from '../../lib/rich'
import { RenderBlock } from './Blocks'
import { Quiz } from './Quiz'

function DoThisNow({ lessonKey, items }: { lessonKey: string; items: LessonContent['doNow'] }) {
  const [checked, setChecked] = useLocalState<Record<string, boolean[]>>('donow', {})
  const mine = checked[lessonKey] ?? []
  const toggle = (i: number) =>
    setChecked(prev => {
      const next = [...(prev[lessonKey] ?? [])]
      next[i] = !next[i]
      return { ...prev, [lessonKey]: next }
    })
  const doneCount = items.filter((_, i) => mine[i]).length

  return (
    <section className="rounded-2xl border-2 border-blood-500/60 bg-ink-850 shadow-[0_0_40px_-12px_rgba(192,57,43,0.45)]">
      <div className="flex items-center justify-between gap-2 border-b border-blood-700/50 px-4 py-3 sm:px-5">
        <p className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-blood-300">
          <Zap size={15} /> Do this now
        </p>
        <span className="text-xs tabular-nums text-fog-400">{doneCount}/{items.length} done</span>
      </div>
      <ul className="divide-y divide-ink-700">
        {items.map((it, i) => (
          <li key={i}>
            <button onClick={() => toggle(i)} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-ink-800/60 sm:px-5">
              {mine[i] ? <SquareCheck size={18} className="mt-0.5 shrink-0 text-emerald-400" /> : <Square size={18} className="mt-0.5 shrink-0 text-fog-500" />}
              <span className="min-w-0 flex-1">
                <span className={`block text-sm leading-relaxed ${mine[i] ? 'text-fog-400 line-through' : 'text-fog-100'}`}>{rich(it.task)}</span>
                {it.time && <span className="mt-0.5 block text-[11px] text-fog-500">⏱ {it.time}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function LessonPage({
  moduleId,
  lessonId,
  content,
  onNavigate,
}: {
  moduleId: string
  lessonId: string
  content: LessonContent
  onNavigate: NavigateFn
}) {
  const meta = findLessonMeta(moduleId, lessonId)
  const { getStatus, markComplete } = useProgress()
  const { prev, next } = prevNext(moduleId, lessonId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [moduleId, lessonId])

  if (!meta) return null
  const { module: mod, lesson } = meta
  const status = getStatus(moduleId, lessonId)
  const key = `${moduleId}/${lessonId}`

  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-3 pt-10 lg:pt-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${MOD_BG[mod.color]} ${MOD_TEXT[mod.color]} ${MOD_BORDER[mod.color]}`}>
            {mod.icon} M{mod.number} · {mod.title}
          </span>
          <span className="flex items-center gap-1 text-xs text-fog-500">
            <Clock size={11} /> {lesson.duration}
          </span>
        </div>
        <h1 className="text-2xl font-bold leading-tight text-fog-100 sm:text-3xl">{lesson.title}</h1>
        <p className="text-sm leading-relaxed text-fog-400 sm:text-base">{rich(content.subtitle)}</p>
      </header>

      {content.sections.map((s, i) => (
        <section key={i} className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-fog-100 sm:text-xl">
            {s.icon && <span className="text-base">{s.icon}</span>}
            {s.title}
          </h2>
          {s.blocks.map((b, j) => <RenderBlock key={j} block={b} />)}
        </section>
      ))}

      <DoThisNow lessonKey={key} items={content.doNow} />

      <Quiz key={key} questions={content.quiz} />

      <footer className="space-y-6 border-t border-ink-700 pt-6">
        <div className="flex justify-center">
          {status === 'completed' ? (
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
              <CheckCircle size={17} /> Lesson completed
            </p>
          ) : (
            <button onClick={() => markComplete(moduleId, lessonId)} className="flex items-center gap-2 rounded-xl bg-blood-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blood-400">
              <Circle size={15} /> Mark lesson complete
            </button>
          )}
        </div>
        <nav className="flex items-stretch justify-between gap-3">
          {prev ? (
            <button
              onClick={() => onNavigate({ type: 'lesson', moduleId: prev.moduleId, lessonId: prev.lessonId })}
              className="group flex max-w-[48%] items-center gap-2 rounded-xl border border-ink-600 px-3 py-2 text-left hover:border-blood-600"
            >
              <ChevronLeft size={15} className="shrink-0 text-fog-500" />
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-fog-500">Previous</span>
                <span className="block truncate text-xs text-fog-200 sm:text-sm">{prev.title}</span>
              </span>
            </button>
          ) : <div />}
          {next ? (
            <button
              onClick={() => onNavigate({ type: 'lesson', moduleId: next.moduleId, lessonId: next.lessonId })}
              className="group ml-auto flex max-w-[48%] items-center gap-2 rounded-xl border border-ink-600 px-3 py-2 text-right hover:border-blood-600"
            >
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-fog-500">Next</span>
                <span className="block truncate text-xs text-fog-200 sm:text-sm">{next.title}</span>
              </span>
              <ChevronRight size={15} className="shrink-0 text-fog-500" />
            </button>
          ) : <div />}
        </nav>
      </footer>
    </article>
  )
}
