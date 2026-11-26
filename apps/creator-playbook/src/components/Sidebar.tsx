import { useState } from 'react'
import { BookOpen, ChevronDown, ChevronRight, Compass, Home, LogOut, Menu, Search, Wrench, X } from 'lucide-react'
import { MODULES, TOTAL_LESSONS } from '../data/curriculum'
import type { AppRoute, NavigateFn, ProgressStatus } from '../types'
import { useProgress } from '../hooks/useProgress'
import { MOD_BAR, MOD_BG, MOD_TEXT } from '../lib/theme'
import { search } from '../lib/search'

function Dot({ status }: { status: ProgressStatus }) {
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${status === 'completed' ? 'bg-emerald-500' : status === 'in-progress' ? 'bg-blood-400' : 'bg-ink-600'}`} />
}

const KIND_LABEL = { lesson: 'Lesson', term: 'Glossary', tool: 'Tool', guide: 'Field Guide' }

export function Sidebar({ route, onNavigate, onLock }: { route: AppRoute; onNavigate: NavigateFn; onLock: () => void }) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set([route.type === 'lesson' ? route.moduleId : 'm0']))
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const { getStatus, getModuleProgress, completedCount } = useProgress()
  const current = route.type === 'lesson' ? route : null
  const hits = search(q)

  const go = (r: AppRoute) => {
    onNavigate(r)
    setOpen(false)
    setQ('')
    if (r.type === 'lesson') setExpanded(s => new Set(s).add(r.moduleId))
  }
  const toggle = (id: string) => setExpanded(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n })

  const navBtn = (r: AppRoute, icon: React.ReactNode, label: string, active: boolean) => (
    <button onClick={() => go(r)} className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold ${active ? 'border-blood-500/70 bg-blood-900/50 text-fog-100' : 'border-ink-600 text-fog-300 hover:border-fog-400 hover:text-fog-100'}`}>
      {icon} {label}
    </button>
  )

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-ink-700 px-4 py-4">
        <button onClick={() => go({ type: 'home' })} className="flex items-center gap-2.5 text-left">
          <span className="flicker flex h-8 w-8 items-center justify-center rounded-xl bg-blood-900 text-base ring-1 ring-blood-700">🎬</span>
          <span>
            <span className="block text-sm font-bold leading-tight text-fog-100">Creator Playbook</span>
            <span className="block text-[10px] text-fog-500">{completedCount}/{TOTAL_LESSONS} lessons done</span>
          </span>
        </button>
        <div className="flex items-center gap-1">
          <button onClick={() => go({ type: 'home' })} title="Home" className="rounded-lg p-1.5 text-fog-400 hover:bg-ink-800 hover:text-fog-100"><Home size={14} /></button>
          <button onClick={onLock} title="Lock" className="rounded-lg p-1.5 text-fog-400 hover:bg-ink-800 hover:text-blood-300"><LogOut size={14} /></button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-ink-700 px-3 py-3">
        {navBtn({ type: 'guide' }, <Compass size={13} />, 'Field Guide', route.type === 'guide' || route.type === 'guide-page')}
        {navBtn({ type: 'tools' }, <Wrench size={13} />, 'Tools', route.type === 'tools' || route.type === 'tool')}
      </div>

      <div className="border-b border-ink-700 px-3 py-3">
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-fog-500" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search lessons, glossary, tools…"
            className="w-full rounded-lg border border-transparent bg-ink-800 py-1.5 pl-8 pr-8 text-xs text-fog-200 placeholder:text-fog-500 outline-none focus:border-fog-500"
          />
          {q && <button onClick={() => setQ('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 text-fog-500 hover:text-fog-200"><X size={11} /></button>}
        </div>
        {q.trim().length >= 2 && (
          <div className="mt-2 max-h-72 space-y-0.5 overflow-y-auto">
            {hits.length === 0 ? (
              <p className="px-2 py-1 text-xs text-fog-500">No results</p>
            ) : (
              hits.map((h, i) => (
                <button key={i} onClick={() => go(h.route)} className="w-full rounded-lg px-2 py-1.5 text-left hover:bg-ink-800">
                  <span className="flex items-center gap-1.5">
                    <span className="shrink-0 rounded bg-ink-700 px-1 text-[9px] font-bold uppercase tracking-wider text-fog-400">{KIND_LABEL[h.kind]}</span>
                    <span className="truncate text-xs font-semibold text-fog-100">{h.title}</span>
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-fog-500">{h.snippet ?? h.sub}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {MODULES.map(m => {
          const isOpen = expanded.has(m.id)
          const pct = getModuleProgress(m.id, m.lessons.length)
          return (
            <div key={m.id}>
              <button onClick={() => toggle(m.id)} className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left hover:bg-ink-800/60 ${current?.moduleId === m.id ? 'bg-ink-800/40' : ''}`}>
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${MOD_BG[m.color]} ${MOD_TEXT[m.color]}`}>{m.number}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-fog-200">{m.title}</span>
                  <span className="mt-1 flex items-center gap-1.5">
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-ink-700"><span className={`block h-full rounded-full ${MOD_BAR[m.color]}`} style={{ width: `${pct}%` }} /></span>
                    <span className="text-[10px] tabular-nums text-fog-500">{pct}%</span>
                  </span>
                </span>
                {isOpen ? <ChevronDown size={12} className="shrink-0 text-fog-500" /> : <ChevronRight size={12} className="shrink-0 text-fog-500" />}
              </button>
              {isOpen && (
                <div className="mb-1 ml-4 mr-2 border-l border-ink-700 pl-2.5">
                  {m.lessons.map(l => {
                    const active = current?.moduleId === m.id && current.lessonId === l.id
                    return (
                      <button key={l.id} onClick={() => go({ type: 'lesson', moduleId: m.id, lessonId: l.id })} className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left ${active ? 'bg-blood-900/50' : 'hover:bg-ink-800/60'}`}>
                        <Dot status={getStatus(m.id, l.id)} />
                        <span className={`truncate text-xs leading-snug ${active ? 'font-semibold text-fog-100' : 'text-fog-400'}`}>{l.title}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
        <button onClick={() => go({ type: 'guide-page', pageId: 'glossary' })} className="mx-3 mt-2 flex w-[calc(100%-1.5rem)] items-center gap-2 rounded-lg border border-ink-700 px-3 py-2 text-xs text-fog-300 hover:border-fog-500">
          <BookOpen size={13} /> Glossary
        </button>
      </nav>
    </div>
  )

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open navigation" className="fixed left-3 top-3 z-40 rounded-xl border border-ink-600 bg-ink-850/95 p-2.5 text-fog-300 shadow-lg backdrop-blur lg:hidden">
        <Menu size={16} />
      </button>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <button onClick={() => setOpen(false)} aria-label="Close navigation" className="absolute right-2 top-3 rounded-lg p-2 text-fog-300 hover:text-fog-100"><X size={18} /></button>
        </div>
      )}
      <div className={`fixed inset-y-0 left-0 z-50 w-[290px] max-w-[84vw] border-r border-ink-700 bg-ink-900 transition-transform lg:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        {content}
      </div>
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-ink-700 bg-ink-900 lg:flex">{content}</aside>
    </>
  )
}
