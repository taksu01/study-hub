import type { WidgetId } from '../components/widgets'

export type ClaimKind = 'principle' | 'mechanic' | 'mydata'

export interface Source {
  label: string
  url: string
}

/** A block of Indonesian script lines (hooks, titles, captions, CTAs). */
export interface Script {
  label?: string
  lines: string[]
  note?: string
}

export type Block =
  | { t: 'p'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  /** Visibly tagged claim. mechanic → needs asOf + sources; believed → community observation, not official. */
  | { t: 'claim'; kind: ClaimKind; text: string; asOf?: string; sources?: Source[]; believed?: boolean }
  /** "My example" box: always about my channel. bad/good are Indonesian lines. */
  | { t: 'example'; title: string; text?: string; bad?: Script; good?: Script; takeaway?: string }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'steps'; items: { label: string; detail?: string }[] }
  | { t: 'callout'; tone: 'tip' | 'warn' | 'key'; title?: string; text: string }
  | { t: 'script'; script: Script }
  | { t: 'widget'; id: WidgetId }

export interface Section {
  title: string
  icon?: string
  blocks: Block[]
}

export interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation: string
}

export interface LessonContent {
  subtitle: string
  sections: Section[]
  /** "Do this now": concrete actions for this week. */
  doNow: { task: string; time?: string }[]
  quiz: QuizQuestion[]
}

export type ModuleContent = Record<string, LessonContent>
