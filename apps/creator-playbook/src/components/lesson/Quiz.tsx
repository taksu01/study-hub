import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react'
import type { QuizQuestion } from '../../content/types'

/** Graded multiple-choice quiz with instant feedback (same pattern as bitcoin-study). */
export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const answered = answers.filter(a => a !== null).length
  const correct = answers.filter((a, i) => a === questions[i].correct).length
  const done = answered === questions.length

  const select = (qi: number, oi: number) => {
    if (answers[qi] !== null) return
    setAnswers(prev => prev.map((a, i) => (i === qi ? oi : a)))
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-700 bg-ink-850">
      <div className="flex items-center justify-between gap-2 border-b border-ink-700 bg-ink-800 px-4 py-3 sm:px-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-fog-300">🎯 Scenario check</p>
        <span className="text-xs tabular-nums text-fog-400">{answered}/{questions.length}</span>
      </div>
      <div className="space-y-6 p-4 sm:p-5">
        {questions.map((q, qi) => {
          const picked = answers[qi]
          return (
            <div key={qi}>
              <p className="mb-2.5 text-sm font-semibold leading-relaxed text-fog-100">
                <span className="mr-1.5 text-blood-400">{qi + 1}.</span>
                {q.question}
              </p>
              <div className="space-y-1.5">
                {q.options.map((opt, oi) => {
                  const show = picked !== null
                  const isCorrect = oi === q.correct
                  const isPicked = picked === oi
                  let cls = 'border-ink-600 hover:border-fog-400 hover:bg-ink-800'
                  if (show && isCorrect) cls = 'border-emerald-500/70 bg-emerald-950/40'
                  else if (show && isPicked) cls = 'border-blood-500/70 bg-blood-900/40'
                  else if (show) cls = 'border-ink-700 opacity-55'
                  return (
                    <button
                      key={oi}
                      onClick={() => select(qi, oi)}
                      disabled={show}
                      className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${show ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
                    >
                      {show && isCorrect ? (
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                      ) : show && isPicked ? (
                        <XCircle size={16} className="mt-0.5 shrink-0 text-blood-400" />
                      ) : (
                        <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-fog-500" />
                      )}
                      <span className="leading-snug text-fog-200">{opt}</span>
                    </button>
                  )
                })}
              </div>
              {picked !== null && (
                <div className={`mt-2 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${picked === q.correct ? 'bg-emerald-950/50 text-emerald-100' : 'bg-blood-900/50 text-blood-300'}`}>
                  <strong>{picked === q.correct ? 'Correct. ' : 'Not quite. '}</strong>
                  <span className="text-fog-200">{q.explanation}</span>
                </div>
              )}
            </div>
          )
        })}
        {done && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blood-700/60 bg-blood-900/30 px-4 py-3">
            <p className="text-sm font-semibold text-fog-100">
              Score: {correct}/{questions.length}
              {correct === questions.length ? ' — clean run.' : correct >= questions.length / 2 ? ' — solid; reread the misses.' : ' — worth a second pass.'}
            </p>
            <button onClick={() => setAnswers(questions.map(() => null))} className="flex items-center gap-1.5 text-xs font-semibold text-blood-300 hover:text-fog-100">
              <RotateCcw size={12} /> Retry
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
