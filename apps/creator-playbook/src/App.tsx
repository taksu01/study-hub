import { useEffect, useState } from 'react'
import type { AppRoute, NavigateFn } from './types'
import { AccessGate } from './components/AccessGate'
import { useAccess } from './hooks/useAccess'
import { useProgress } from './hooks/useProgress'
import { Sidebar } from './components/Sidebar'
import { GuideIndex, GuidePageView, HomePage, ToolPage, ToolsPage } from './components/Pages'
import { LessonPage } from './components/lesson/LessonPage'
import { getLesson } from './content'
import { TOOLS } from './components/widgets'
import { GUIDE_PAGES } from './content/guide'

function parseRoute(hash: string): AppRoute {
  const h = hash.replace(/^#\/?/, '')
  if (!h) return { type: 'home' }
  if (h === 'tools') return { type: 'tools' }
  if (h === 'guide') return { type: 'guide' }
  let m = h.match(/^lesson\/([^/]+)\/([^/]+)$/)
  if (m && getLesson(m[1], m[2])) return { type: 'lesson', moduleId: m[1], lessonId: m[2] }
  m = h.match(/^tools\/([^/]+)$/)
  if (m && TOOLS.some(t => t.id === m![1])) return { type: 'tool', toolId: m[1] }
  m = h.match(/^guide\/([^/]+)$/)
  if (m && (m[1] === 'glossary' || GUIDE_PAGES.some(p => p.id === m![1]))) return { type: 'guide-page', pageId: m[1] }
  return { type: 'home' }
}

function toHash(r: AppRoute): string {
  switch (r.type) {
    case 'home': return '#/'
    case 'lesson': return `#/lesson/${r.moduleId}/${r.lessonId}`
    case 'tools': return '#/tools'
    case 'tool': return `#/tools/${r.toolId}`
    case 'guide': return '#/guide'
    case 'guide-page': return `#/guide/${r.pageId}`
  }
}

function Playbook({ onLock }: { onLock: () => void }) {
  const { markVisited } = useProgress()
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.hash))

  useEffect(() => {
    const onHash = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (route.type === 'lesson') markVisited(route.moduleId, route.lessonId)
    if (route.type !== 'lesson') window.scrollTo(0, 0)
  }, [route, markVisited])

  const navigate: NavigateFn = to => {
    window.history.pushState(null, '', toHash(to))
    setRoute(to)
  }

  const lesson = route.type === 'lesson' ? getLesson(route.moduleId, route.lessonId) : undefined

  return (
    <div className="flex min-h-dvh">
      <Sidebar route={route} onNavigate={navigate} onLock={onLock} />
      <main className="room-glow min-w-0 flex-1 overflow-x-hidden">
        {route.type === 'home' && <HomePage onNavigate={navigate} />}
        {route.type === 'tools' && <ToolsPage onNavigate={navigate} />}
        {route.type === 'tool' && <ToolPage toolId={route.toolId} onNavigate={navigate} />}
        {route.type === 'guide' && <GuideIndex onNavigate={navigate} />}
        {route.type === 'guide-page' && <GuidePageView pageId={route.pageId} onNavigate={navigate} />}
        {route.type === 'lesson' && lesson && (
          <LessonPage key={`${route.moduleId}/${route.lessonId}`} moduleId={route.moduleId} lessonId={route.lessonId} content={lesson} onNavigate={navigate} />
        )}
      </main>
    </div>
  )
}

export default function App() {
  const { granted, tryUnlock, signOut } = useAccess()
  if (!granted) return <AccessGate onUnlock={tryUnlock} />
  return <Playbook onLock={signOut} />
}
