import type { WidgetId } from '../components/widgets'

export interface GuidePage {
  id: string
  emoji: string
  title: string
  blurb: string
  /** checklist items (persisted ticks) */
  checklist?: { item: string; detail?: string }[]
  /** ordered loop steps */
  loop?: { when: string; item: string; detail?: string }[]
  widget?: WidgetId
  /** extra quick-reference notes */
  notes?: string[]
}

export const GUIDE_PAGES: GuidePage[] = [
  {
    id: 'pre-film',
    emoji: '🎬',
    title: 'Pre-film checklist',
    blurb: 'Two minutes before you hit record.',
    checklist: [
      { item: 'Topic scored ≥ 60 (or a deliberate test)', detail: 'Brand fit above 3. Run it through the Topic Scorer.' },
      { item: 'Cold open written: the scariest moment first', detail: 'Dramatic moment → premise → stakes. No "halo semua".' },
      { item: 'Stakes land inside 3 seconds (Shorts) / 30 seconds (long-form)' },
      { item: 'One open loop that only the ending closes' },
      { item: 'Re-hook every 30–60 seconds marked in the script' },
      { item: 'Runtime cap respected', detail: 'Shorts ~2:30–3:00 for story content. Long-form 10–15 min. Past ~20 min the edit cost explodes.' },
      { item: 'CTA planned: which long-form does this Short point to?' },
      { item: 'Image pointers numbered in the script for B-roll' },
      { item: 'Set check: beanie, gold glasses, black tee, red light' },
      { item: 'If sponsored: integration written as a story device, not an ad read' },
    ],
  },
  {
    id: 'pre-publish',
    emoji: '📦',
    title: 'Pre-publish packaging',
    blurb: 'Before the upload button.',
    checklist: [
      { item: 'Title: curiosity gap, honest, under ~60 characters' },
      { item: '3 title options written; best one scored or A/B tested' },
      { item: 'Thumbnail: my expression + one eerie element + ≤ 3 words' },
      { item: 'Thumbnail text adds to the title instead of repeating it' },
      { item: 'Part 2+ can stand alone: its own hook, not just "Part 2"' },
      { item: 'YouTube description: first line hooks, links + chapters below' },
      { item: 'Short: related-video link set to the matching long-form' },
      { item: 'Pinned comment with the CTA / sponsor link (long-form)' },
      { item: 'Sponsor/affiliate link tested from my own phone' },
      { item: 'AI disclosure toggled if realistic AI visuals or voice are used' },
      { item: 'Credit the original creator for ARG/creepypasta retellings' },
    ],
  },
  {
    id: 'weekly-loop',
    emoji: '🔁',
    title: 'Weekly operating loop',
    blurb: 'The system that works even on a bad week.',
    loop: [
      { when: 'Daily · 2 min', item: 'Glance: yesterday’s Short completion + any outlier', detail: 'Look only. No decisions on a single day.' },
      { when: 'Mon', item: 'Script Lane 2 from the beat template' },
      { when: 'Tue', item: 'Record Lane 2' },
      { when: 'Wed', item: 'Batch-record ~8 Shorts (half day) → buffer' },
      { when: 'Thu', item: 'Edit / hand off · 3 titles + thumbnails' },
      { when: 'Fri', item: 'Publish long-form · Shorts point at it · 20 min comments' },
      { when: 'Sat · 60 min', item: 'Research loop + Topic Scorer + Weekly Scorecard', detail: 'Score 5 topics, pick next week’s Lane 2, log shipped/tested/rested.' },
      { when: 'Sun', item: 'Day off. Real one.' },
      { when: 'Monthly', item: 'Walk the funnel of truth left; review experiments on their dates' },
    ],
    notes: ['Crunch week = 3 TikTok + 1 YouTube from the buffer. No new formats, no epics.', 'Buffer target: 1–2 weeks of finished Shorts.'],
  },
  {
    id: 'topic-card',
    emoji: '🎯',
    title: 'Topic scoring card',
    blurb: 'Hook · Curiosity · Payoff · Platform · Brand · Sponsor · Ease · Series.',
    widget: 'topic-scorer',
  },
  {
    id: 'deal-scope',
    emoji: '📝',
    title: 'Deal scope checklist',
    blurb: 'Every line answered in writing before you say yes.',
    widget: 'deal-scope',
  },
  {
    id: 'scorecard',
    emoji: '📋',
    title: 'Weekly scorecard',
    blurb: 'Judge the system, not single videos.',
    widget: 'weekly-scorecard',
  },
]
