import type { ComponentType } from 'react'
import { FunnelMapper } from './tools/FunnelMapper'
import { TopicScorer } from './tools/TopicScorer'
import { HookLab } from './tools/HookLab'
import { TwoEngine } from './tools/TwoEngine'
import { BrandFilter } from './tools/BrandFilter'
import { WeeklyPlanner } from './tools/WeeklyPlanner'
import { WeeklyScorecard } from './tools/WeeklyScorecard'
import { FunnelOfTruth, FunnelStages, BrandLens, MixBalancer, ConversionLeak } from './labs/FunnelLabs'
import { RetentionCurve, TrendLifecycle } from './labs/CurveLabs'
import { ExperimentCard, PitchFunnel, DealScope, ArgMvp } from './labs/OpsLabs'
import { ImagePromptBuilder, PromptLibrary } from './labs/AiLabs'

/** Every widget a lesson block can embed by id. */
export const WIDGETS = {
  'funnel-mapper': FunnelMapper,
  'topic-scorer': TopicScorer,
  'hook-lab': HookLab,
  'two-engine': TwoEngine,
  'brand-filter': BrandFilter,
  'weekly-planner': WeeklyPlanner,
  'weekly-scorecard': WeeklyScorecard,
  'funnel-of-truth': FunnelOfTruth,
  'funnel-stages': FunnelStages,
  'brand-lens': BrandLens,
  'mix-balancer': MixBalancer,
  'conversion-leak': ConversionLeak,
  'retention-curve': RetentionCurve,
  'trend-lifecycle': TrendLifecycle,
  'experiment-card': ExperimentCard,
  'pitch-funnel': PitchFunnel,
  'deal-scope': DealScope,
  'arg-mvp': ArgMvp,
  'image-prompt': ImagePromptBuilder,
  'prompt-library': PromptLibrary,
} satisfies Record<string, ComponentType>

export type WidgetId = keyof typeof WIDGETS

/** The 7 standalone tools (also embedded in lessons). */
export const TOOLS: { id: WidgetId; name: string; emoji: string; blurb: string; lesson: [string, string] }[] = [
  { id: 'topic-scorer', name: 'Topic Scorer', emoji: '🎯', blurb: '8 sliders → total, verdict, type and main risk. Saves past scores.', lesson: ['m5', 'outliers-research-loop'] },
  { id: 'hook-lab', name: 'Hook Lab', emoji: '🪝', blurb: 'Seven hook types, weak vs strong, and a checklist for your own.', lesson: ['m2', 'hook-types'] },
  { id: 'funnel-mapper', name: 'Funnel Mapper', emoji: '🔻', blurb: 'Drag my content types into TOFU / MOFU / BOFU and see the gaps.', lesson: ['m1', 'map-my-content'] },
  { id: 'two-engine', name: 'Two-Engine Calculator', emoji: '⚙️', blurb: 'Where the money really comes from: Shorts vs long-form vs deals.', lesson: ['m7', 'revenue-stack'] },
  { id: 'brand-filter', name: 'Trend Brand Filter', emoji: '🧪', blurb: 'Yes/no questions → Host it, Twist it, or Skip it.', lesson: ['m5', 'brand-filter'] },
  { id: 'weekly-planner', name: 'Weekly Planner', emoji: '🗓️', blurb: 'Normal, crunch and experiment weeks, with the Shorts buffer gauge.', lesson: ['m6', 'two-lanes'] },
  { id: 'weekly-scorecard', name: 'Weekly Scorecard', emoji: '📋', blurb: 'Shipped, tested, conversions, deals, income trend, days off.', lesson: ['m6', 'metrics-cadence'] },
]
