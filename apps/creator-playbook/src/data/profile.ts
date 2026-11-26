/**
 * Public channel facts. This is the ONLY place stats live: update a number
 * and its `asOf` here, and every lesson and the home page pick it up.
 *
 * Public numbers only (handles, follower counts). This repo and site are
 * public, so nothing private (income, deal terms, job, family) goes here.
 */

export interface PlatformStat {
  platform: 'TikTok' | 'YouTube' | 'Instagram' | 'Facebook'
  handle: string
  /** Rounded public follower / subscriber count */
  followers: number
  unit: 'followers' | 'subscribers'
  asOf: string
  role: string
}

export const PROFILE = {
  name: 'Taksu Wijaya',
  brandLine:
    'A charismatic Indonesian storyteller who turns internet mysteries, eerie stories, and strange events into dramatic, cinematic content.',
  language: 'Bahasa Indonesia',
  look: 'Beanie, gold-frame glasses, black tee, red-lit room',
  stats: [
    { platform: 'TikTok', handle: '@taksu_wijaya', followers: 800_000, unit: 'followers', asOf: 'Sep 2026', role: 'Growth engine & testing ground' },
    { platform: 'YouTube', handle: '@taksuwijaya', followers: 118_000, unit: 'subscribers', asOf: 'Nov 2026', role: 'Loyal audience & money base' },
    { platform: 'Instagram', handle: '@taksuwijaya', followers: 74_000, unit: 'followers', asOf: 'Sep 2026', role: 'Repurpose now, "me" content later' },
    { platform: 'Facebook', handle: 'Taksu Wijaya', followers: 26_000, unit: 'followers', asOf: 'Sep 2026', role: 'Not core; open if monetization fits' },
  ] satisfies PlatformStat[],
  /** Earlier public data point, used to show growth */
  youtubeEarlier: { followers: 28_000, asOf: 'Mar 2026' },
} as const

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`
  return String(n)
}

export function stat(platform: PlatformStat['platform']) {
  return PROFILE.stats.find(s => s.platform === platform)!
}

/** Weekly output targets used by the planner and mix lessons. */
export const OUTPUT_TARGETS = {
  normal: { tiktok: 6, youtube: 1, instagram: 5 },
  minimum: { tiktok: 3, youtube: 1, instagram: 0 },
} as const
