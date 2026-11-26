import type { ModuleColor } from '../types'

// Literal class strings so Tailwind can see them.
export const MOD_TEXT: Record<ModuleColor, string> = {
  slate: 'text-slate-300', red: 'text-red-400', rose: 'text-rose-400', sky: 'text-sky-400',
  amber: 'text-amber-400', teal: 'text-teal-400', indigo: 'text-indigo-400', emerald: 'text-emerald-400',
  orange: 'text-orange-400', violet: 'text-violet-400', fuchsia: 'text-fuchsia-400', cyan: 'text-cyan-400',
}
export const MOD_BG: Record<ModuleColor, string> = {
  slate: 'bg-slate-500/15', red: 'bg-red-500/15', rose: 'bg-rose-500/15', sky: 'bg-sky-500/15',
  amber: 'bg-amber-500/15', teal: 'bg-teal-500/15', indigo: 'bg-indigo-500/15', emerald: 'bg-emerald-500/15',
  orange: 'bg-orange-500/15', violet: 'bg-violet-500/15', fuchsia: 'bg-fuchsia-500/15', cyan: 'bg-cyan-500/15',
}
export const MOD_BAR: Record<ModuleColor, string> = {
  slate: 'bg-slate-400', red: 'bg-red-500', rose: 'bg-rose-500', sky: 'bg-sky-500',
  amber: 'bg-amber-500', teal: 'bg-teal-500', indigo: 'bg-indigo-500', emerald: 'bg-emerald-500',
  orange: 'bg-orange-500', violet: 'bg-violet-500', fuchsia: 'bg-fuchsia-500', cyan: 'bg-cyan-500',
}
export const MOD_BORDER: Record<ModuleColor, string> = {
  slate: 'border-slate-500/40', red: 'border-red-500/40', rose: 'border-rose-500/40', sky: 'border-sky-500/40',
  amber: 'border-amber-500/40', teal: 'border-teal-500/40', indigo: 'border-indigo-500/40', emerald: 'border-emerald-500/40',
  orange: 'border-orange-500/40', violet: 'border-violet-500/40', fuchsia: 'border-fuchsia-500/40', cyan: 'border-cyan-500/40',
}

export type Stage = 'tofu' | 'mofu' | 'bofu'

export const STAGES: Record<Stage, {
  label: string; long: string; job: string; text: string; bg: string; border: string; fill: string; bar: string
}> = {
  tofu: {
    label: 'TOFU', long: 'Top of funnel · Attention', job: 'Get strangers to stop scrolling',
    text: 'text-sky-300', bg: 'bg-sky-500/10', border: 'border-sky-500/40', fill: '#38bdf8', bar: 'bg-sky-400',
  },
  mofu: {
    label: 'MOFU', long: 'Middle of funnel · Trust', job: 'Turn viewers into people who come back for me',
    text: 'text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-500/40', fill: '#a78bfa', bar: 'bg-violet-400',
  },
  bofu: {
    label: 'BOFU', long: 'Bottom of funnel · Conversion', job: 'Turn trust into an action that pays',
    text: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/40', fill: '#fbbf24', bar: 'bg-amber-400',
  },
}
