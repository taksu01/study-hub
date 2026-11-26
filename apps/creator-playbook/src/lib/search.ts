import { MODULES } from '../data/curriculum'
import { CONTENT } from '../content'
import { GLOSSARY } from '../content/glossary'
import { GUIDE_PAGES } from '../content/guide'
import { TOOLS } from '../components/widgets'
import type { Block } from '../content/types'
import type { AppRoute } from '../types'
import { plain } from './rich'

export interface Hit {
  kind: 'lesson' | 'term' | 'tool' | 'guide'
  title: string
  sub: string
  route: AppRoute
  /** short snippet around the match */
  snippet?: string
}

interface Doc { hit: Hit; title: string; body: string }

function blockText(b: Block): string {
  switch (b.t) {
    case 'p': return b.text
    case 'list': return b.items.join(' ')
    case 'claim': return b.text
    case 'example': return [b.title, b.text, ...(b.bad?.lines ?? []), ...(b.good?.lines ?? []), b.takeaway].filter(Boolean).join(' ')
    case 'table': return [...b.head, ...b.rows.flat()].join(' ')
    case 'steps': return b.items.map(i => `${i.label} ${i.detail ?? ''}`).join(' ')
    case 'callout': return `${b.title ?? ''} ${b.text}`
    case 'script': return b.script.lines.join(' ')
    case 'widget': return ''
  }
}

let index: Doc[] | null = null

function build(): Doc[] {
  const docs: Doc[] = []
  for (const m of MODULES) {
    for (const l of m.lessons) {
      const c = CONTENT[m.id]?.[l.id]
      const body = c ? plain([c.subtitle, ...c.sections.flatMap(s => [s.title, ...s.blocks.map(blockText)]), ...c.doNow.map(d => d.task)].join(' ')) : ''
      docs.push({ title: l.title, body, hit: { kind: 'lesson', title: l.title, sub: `M${m.number} · ${m.title}`, route: { type: 'lesson', moduleId: m.id, lessonId: l.id } } })
    }
  }
  for (const t of GLOSSARY) docs.push({ title: t.term, body: t.def, hit: { kind: 'term', title: t.term, sub: t.def, route: { type: 'guide-page', pageId: 'glossary' } } })
  for (const t of TOOLS) docs.push({ title: t.name, body: t.blurb, hit: { kind: 'tool', title: `${t.emoji} ${t.name}`, sub: t.blurb, route: { type: 'tool', toolId: t.id } } })
  for (const g of GUIDE_PAGES) docs.push({ title: g.title, body: [g.blurb, ...(g.checklist?.map(c => c.item) ?? []), ...(g.loop?.map(c => c.item) ?? [])].join(' '), hit: { kind: 'guide', title: `${g.emoji} ${g.title}`, sub: g.blurb, route: { type: 'guide-page', pageId: g.id } } })
  return docs
}

export function search(q: string, limit = 12): Hit[] {
  const query = q.trim().toLowerCase()
  if (query.length < 2) return []
  index ??= build()
  const words = query.split(/\s+/)
  const scored: { hit: Hit; score: number }[] = []
  for (const d of index) {
    const t = d.title.toLowerCase()
    const b = d.body.toLowerCase()
    if (!words.every(w => t.includes(w) || b.includes(w))) continue
    let score = words.reduce((s, w) => s + (t.includes(w) ? 10 : 0) + (b.includes(w) ? 1 : 0), 0)
    if (t === query) score += 20
    let snippet: string | undefined
    if (d.hit.kind === 'lesson') {
      const at = b.indexOf(words[0])
      if (at >= 0) snippet = (at > 30 ? '…' : '') + d.body.slice(Math.max(0, at - 30), at + 70).trim() + '…'
    }
    scored.push({ hit: { ...d.hit, snippet }, score })
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map(s => s.hit)
}
