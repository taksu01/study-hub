export interface LessonMeta {
  id: string
  title: string
  duration: string
}

export type ModuleColor =
  | 'slate' | 'red' | 'rose' | 'sky' | 'amber' | 'teal'
  | 'indigo' | 'emerald' | 'orange' | 'violet' | 'fuchsia' | 'cyan'

export interface Module {
  id: string
  number: number
  title: string
  tagline: string
  icon: string
  color: ModuleColor
  lessons: LessonMeta[]
}

export type ProgressStatus = 'not-started' | 'in-progress' | 'completed'

export interface LessonProgress {
  status: ProgressStatus
  lastVisited?: string
}

export interface AppProgress {
  lessons: Record<string, LessonProgress>
  lastVisited?: string
}

export type AppRoute =
  | { type: 'home' }
  | { type: 'lesson'; moduleId: string; lessonId: string }
  | { type: 'tools' }
  | { type: 'tool'; toolId: string }
  | { type: 'guide' }
  | { type: 'guide-page'; pageId: string }

export type NavigateFn = (route: AppRoute) => void
