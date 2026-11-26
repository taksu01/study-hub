import type { Module } from '../types'

export const MODULES: Module[] = [
  {
    id: 'm0', number: 0, title: 'Your Creator OS', icon: '🧭', color: 'slate',
    tagline: 'The priority order, the funnel of truth, and how to use this hub',
    lessons: [
      { id: 'priority-stack', title: 'Views → Brand → Money → Enjoyment', duration: '7 min' },
      { id: 'funnel-of-truth', title: 'The Funnel of Truth & Walking Left', duration: '8 min' },
      { id: 'how-to-use', title: 'Course Mode vs Field Guide Mode', duration: '4 min' },
    ],
  },
  {
    id: 'm1', number: 1, title: 'The Funnel', icon: '🔻', color: 'red',
    tagline: 'TOFU, MOFU, BOFU: attention → trust → conversion, for me and for brands',
    lessons: [
      { id: 'three-stages', title: 'Attention → Trust → Conversion', duration: '9 min' },
      { id: 'brand-funnel', title: 'How Brands See the Funnel', duration: '9 min' },
      { id: 'map-my-content', title: 'Mapping My Content', duration: '10 min' },
      { id: 'weekly-mix', title: 'The Weekly Content Mix', duration: '8 min' },
      { id: 'converters', title: 'Turning Viewers into Converters', duration: '11 min' },
    ],
  },
  {
    id: 'm2', number: 2, title: 'Hooks & Retention', icon: '🪝', color: 'rose',
    tagline: 'The first 3 seconds, the first 30 seconds, and keeping them to the payoff',
    lessons: [
      { id: 'hook-anatomy', title: 'Hook Anatomy: 3 Seconds vs 30 Seconds', duration: '8 min' },
      { id: 'hook-types', title: 'Seven Hook Types in My Voice', duration: '10 min' },
      { id: 'cold-open-rewrites', title: 'From "Halo Semua" to a Cold Open', duration: '7 min' },
      { id: 'retention-curves', title: 'Reading Retention Curves', duration: '10 min' },
      { id: 'series-mechanics', title: 'Series Mechanics & the Part 2 Collapse', duration: '10 min' },
    ],
  },
  {
    id: 'm3', number: 3, title: 'How the Algorithms Work', icon: '📡', color: 'sky',
    tagline: 'What each platform actually rewards, dated and sourced',
    lessons: [
      { id: 'tiktok-fyp', title: 'TikTok For You', duration: '9 min' },
      { id: 'youtube-longform', title: 'YouTube: Browse, Suggested, Search', duration: '10 min' },
      { id: 'shorts-system', title: 'Shorts as a Separate System', duration: '9 min' },
      { id: 'reels-facebook', title: 'Instagram Reels & Facebook', duration: '8 min' },
      { id: 'myths', title: 'Myth vs Fact', duration: '7 min' },
    ],
  },
  {
    id: 'm4', number: 4, title: 'Packaging', icon: '🖼️', color: 'amber',
    tagline: 'Titles, thumbnails and captions that earn the click honestly',
    lessons: [
      { id: 'title-formulas', title: 'Curiosity Gap Without Clickbait', duration: '9 min' },
      { id: 'thumbnails', title: 'Thumbnails for a Face-Driven Channel', duration: '8 min' },
      { id: 'packaging-tests', title: 'Testing Packaging & the Part 2 Drop', duration: '9 min' },
      { id: 'captions', title: 'Captions, Descriptions & Hashtags', duration: '7 min' },
    ],
  },
  {
    id: 'm5', number: 5, title: 'Reading Trends', icon: '🌒', color: 'teal',
    tagline: 'Find rabbit holes worth hosting, and skip the ones that are not mine',
    lessons: [
      { id: 'trend-lifecycle', title: 'The Trend Lifecycle', duration: '7 min' },
      { id: 'trend-sources', title: 'Where Trends Come From', duration: '8 min' },
      { id: 'brand-filter', title: 'The Brand Filter', duration: '8 min' },
      { id: 'outliers-research-loop', title: 'Outliers & the 60-Minute Research Loop', duration: '10 min' },
    ],
  },
  {
    id: 'm6', number: 6, title: 'Analytics & Operations', icon: '📊', color: 'indigo',
    tagline: 'Run it like a business: metrics, experiments, lanes and bad weeks',
    lessons: [
      { id: 'metrics-dictionary', title: 'The Metrics Dictionary', duration: '9 min' },
      { id: 'metrics-cadence', title: 'Metrics by Cadence & the KPIs That Pay', duration: '9 min' },
      { id: 'content-experiments', title: 'Running a Content Experiment', duration: '10 min' },
      { id: 'two-lanes', title: 'The Two-Lane Production System', duration: '10 min' },
      { id: 'bad-week', title: 'The Bad-Week Minimum Plan', duration: '6 min' },
    ],
  },
  {
    id: 'm7', number: 7, title: 'Making Money: Brands', icon: '🤝', color: 'emerald',
    tagline: 'Two engines, sponsorship as a system, and deals that protect you',
    lessons: [
      { id: 'revenue-stack', title: 'The Revenue Stack & Two Engines', duration: '9 min' },
      { id: 'views-vs-conversion', title: 'Views vs Conversion: Why Brands Rebook', duration: '8 min' },
      { id: 'sponsorship-system', title: 'Sponsorship as a System', duration: '9 min' },
      { id: 'pitching', title: 'Pitching, Media Kit & Rate Cards', duration: '11 min' },
      { id: 'deal-scope', title: 'Deal Scope & Negotiation', duration: '10 min' },
      { id: 'affiliate-risk', title: 'Affiliate Risk & Testing Your Own Links', duration: '7 min' },
    ],
  },
  {
    id: 'm8', number: 8, title: 'Making Money: Own Products', icon: '🗝️', color: 'orange',
    tagline: 'Owned audience, memberships, and the ARG website done the MVP way',
    lessons: [
      { id: 'owned-audience', title: 'Owned Audience', duration: '7 min' },
      { id: 'memberships', title: 'Memberships: Early-Access Stories', duration: '8 min' },
      { id: 'arg-mvp', title: 'The ARG Website MVP', duration: '10 min' },
    ],
  },
  {
    id: 'm9', number: 9, title: 'Leveraging AI', icon: '🤖', color: 'violet',
    tagline: 'AI as crew, never as the star: workflow, disclosure and prompts',
    lessons: [
      { id: 'ai-boundaries', title: 'Where AI Helps, Where It Must Not', duration: '7 min' },
      { id: 'image-workflow', title: 'My Image Workflow', duration: '8 min' },
      { id: 'ai-disclosure', title: 'AI Disclosure Rules', duration: '8 min' },
      { id: 'prompt-library', title: 'The Prompt Library', duration: '6 min' },
    ],
  },
  {
    id: 'm10', number: 10, title: 'The Professional Creator', icon: '🎭', color: 'fuchsia',
    tagline: 'Brand, team, brand comms, ethics, admin, and the creator mind',
    lessons: [
      { id: 'brand-identity', title: 'Brand Identity & Positioning', duration: '8 min' },
      { id: 'team-sops', title: 'Working With a Team: Briefs & SOPs', duration: '9 min' },
      { id: 'brand-comms', title: 'Communicating With Brands', duration: '7 min' },
      { id: 'copyright-ethics', title: 'Copyright, Guidelines & Ethics', duration: '10 min' },
      { id: 'admin-basics', title: 'NIB & Tax Basics (Indonesia)', duration: '7 min' },
      { id: 'creator-mind', title: "The Creator's Mind", duration: '9 min' },
      { id: 'focus', title: 'Focus & Motivation', duration: '7 min' },
    ],
  },
  {
    id: 'm11', number: 11, title: 'Audience & Community', icon: '👥', color: 'cyan',
    tagline: 'Who watches at midnight, what they reward, and how fans are made',
    lessons: [
      { id: 'persona', title: 'The Audience Persona', duration: '7 min' },
      { id: 'comments-community', title: 'Comments as Research & IG as "Me"', duration: '8 min' },
      { id: 'recurring-cast', title: 'Recurring Cast & Series as Fandom', duration: '7 min' },
    ],
  },
]

export function findModule(moduleId: string): Module | undefined {
  return MODULES.find(m => m.id === moduleId)
}

export function findLessonMeta(moduleId: string, lessonId: string) {
  const mod = findModule(moduleId)
  if (!mod) return null
  const idx = mod.lessons.findIndex(l => l.id === lessonId)
  if (idx === -1) return null
  return { module: mod, lesson: mod.lessons[idx], index: idx }
}

export const FLAT_LESSONS = MODULES.flatMap(mod =>
  mod.lessons.map(lesson => ({ moduleId: mod.id, lessonId: lesson.id, title: lesson.title })),
)

export function prevNext(moduleId: string, lessonId: string) {
  const i = FLAT_LESSONS.findIndex(l => l.moduleId === moduleId && l.lessonId === lessonId)
  return {
    prev: i > 0 ? FLAT_LESSONS[i - 1] : null,
    next: i >= 0 && i < FLAT_LESSONS.length - 1 ? FLAT_LESSONS[i + 1] : null,
  }
}

export const TOTAL_LESSONS = FLAT_LESSONS.length
export const TOTAL_MODULES = MODULES.length
