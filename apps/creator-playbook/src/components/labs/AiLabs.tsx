import { useState } from 'react'
import { Check2, CopyButton, NumberField, Segmented, TextField, WidgetFrame } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

/* ───────────────── Image prompt builder (M9.2) ───────────────── */

const LOOKS = {
  red: 'dim room lit by a single deep-red light, heavy shadows, cinematic',
  night: 'cold blue-grey night, fog, sodium streetlight glow, cinematic',
  analog: 'found-footage look, VHS grain, timestamp-free, slightly overexposed, unsettling',
  archive: 'aged archival photograph, film grain, faded colors, documentary feel',
} as const

const SAFETY = [
  { k: 'gore', text: 'no gore, no blood, no visible injuries' },
  { k: 'weapons', text: 'no weapons pointed at anyone or at the viewer' },
  { k: 'adults', text: 'all characters are clearly adults' },
  { k: 'logos', text: 'no brand logos, no readable text or watermarks' },
] as const

export function ImagePromptBuilder() {
  const [n, setN] = useState(1)
  const [scene, setScene] = useState('')
  const [subject, setSubject] = useState('')
  const [look, setLook] = useState<keyof typeof LOOKS>('red')
  const [ratio, setRatio] = useState<'9:16' | '16:9'>('9:16')
  const [anchor, setAnchor] = useLocalState('img-anchor', 'consistent illustrated-photoreal style, muted palette, shallow depth of field')
  const [safe, setSafe] = useState<Record<string, boolean>>({ gore: true, weapons: true, adults: true, logos: true })

  const constraints = SAFETY.filter(s => safe[s.k]).map(s => s.text).join('; ')
  const prompt = `[Image ${n}] ${scene || '<scene from the script beat>'}. ${subject ? `Subject: ${subject}. ` : ''}Mood: ${LOOKS[look]}. Style anchor: ${anchor}. Aspect ratio ${ratio}. Constraints: ${constraints || 'none'}.`
  const allSafe = SAFETY.every(s => safe[s.k])

  return (
    <WidgetFrame emoji="🖼️" title="Image prompt builder" hint="One image pointer from the script becomes one prompt. Paste it, generate ONE image, review, next.">
      <div className="grid gap-3 sm:grid-cols-[90px_1fr]">
        <NumberField label="Pointer #" value={n} onChange={setN} min={1} />
        <TextField label="Scene (from the script beat)" value={scene} onChange={setScene} placeholder="e.g. a narrow cave passage, a hand-drawn map pinned to rock" />
      </div>
      <div className="mt-3"><TextField label="Subject (optional)" value={subject} onChange={setSubject} placeholder="e.g. an adult caver in a headlamp, seen from behind" /></div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Segmented size="sm" value={look} onChange={setLook} options={[{ value: 'red', label: 'Red room' }, { value: 'night', label: 'Blue night' }, { value: 'analog', label: 'Analog' }, { value: 'archive', label: 'Archive' }]} />
        <Segmented size="sm" value={ratio} onChange={setRatio} options={[{ value: '9:16', label: '9:16' }, { value: '16:9', label: '16:9' }]} />
      </div>
      <div className="mt-3"><TextField label="Style anchor (reused on every image for consistency; saved)" value={anchor} onChange={setAnchor} /></div>
      <div className="mt-3 grid gap-0.5 sm:grid-cols-2">
        {SAFETY.map(s => <Check2 key={s.k} checked={!!safe[s.k]} onChange={() => setSafe(x => ({ ...x, [s.k]: !x[s.k] }))}>{s.text}</Check2>)}
      </div>
      {!allSafe && <p className="mt-2 rounded-lg bg-blood-500/15 px-3 py-2 text-xs text-blood-300">A safety rule is off. Those rules are not optional for this channel.</p>}
      <div className="mt-3 rounded-xl border border-ink-600 bg-ink-950 p-3">
        <div className="mb-1.5 flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-wider text-fog-400">Prompt</p>
          <CopyButton text={prompt} />
        </div>
        <p className="font-mono text-xs leading-relaxed text-fog-200">{prompt}</p>
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── Prompt library (M9.4) ───────────────── */

export const PROMPTS = [
  {
    cat: 'Research',
    title: 'Rabbit-hole research brief',
    text: `I'm an Indonesian horror/mystery storyteller. Research "{topic}" for a 10–15 minute retelling.\nGive me: 1) a timeline of what verifiably happened, with sources, 2) what is disputed or unverified (label it clearly), 3) the 3 most unsettling true details, 4) open questions the story leaves, 5) any real victims or families involved, so I can handle them with care.\nDo not invent facts. If you are unsure, say so.`,
  },
  {
    cat: 'Research',
    title: 'Fact-check my script',
    text: `Fact-check this script line by line. For each factual claim, mark: VERIFIED (with source), UNVERIFIED, or WRONG (with the correction). Ignore dramatic narration that is clearly stylistic.\n\nScript:\n{script}`,
  },
  {
    cat: 'Structure',
    title: 'Beat sheet the editor can follow',
    text: `Turn this story into a beat sheet for a {length}-minute video:\nCold open (the scariest moment) → premise → stakes → 3–5 escalation beats (each with a re-hook question) → payoff → cliffhanger/CTA.\nFor each beat give: timestamp target, what I say (1 line, Bahasa Indonesia), what's on screen, and an image pointer number.\n\nStory notes:\n{notes}`,
  },
  {
    cat: 'Hooks',
    title: '7 hooks, one per type',
    text: `Write 7 opening lines in natural spoken Bahasa Indonesia (my register: dramatic, poetic, a bit playful, never loud) for "{topic}". One per type: cold-open moment, open loop, rule/prohibition ("Jangan…"), "could this be real?", stakes, pattern interrupt, visual hook (describe the first frame).\nRules: no "halo semua", stakes within 3 seconds, max 2 sentences each.`,
  },
  {
    cat: 'Planning',
    title: 'Score a topic with my rubric',
    text: `Score "{topic}" 1–10 on: Hook, Curiosity/retention, Story payoff, Platform fit, Brand fit (am I the host of this rabbit hole?), Sponsor friendliness, Production ease (10 = easiest), Series potential.\nGive the total /80, a verdict (Greenlight ≥60, Maybe 45–59, Reject <45; Brand fit ≤3 = Reject), the main risk, and whether it's a Short, a long-form or a series.`,
  },
  {
    cat: 'Packaging',
    title: 'Title variants (Indonesian)',
    text: `Give me 10 YouTube title options in Bahasa Indonesia for a video about "{topic}". Mix these formulas: curiosity gap, "could this be real?", a specific strange detail, a rule/prohibition, a question.\nRules: under 60 characters, no ALL CAPS words except one, no lies about the content, no "VIRAL!!" clickbait. Mark your top 3 and say why.`,
  },
  {
    cat: 'Packaging',
    title: 'Thumbnail text (≤3 words)',
    text: `Suggest 8 thumbnail text options (max 3 words, Bahasa Indonesia) for "{title}". The thumbnail shows my face with {expression} + one eerie element: {element}. The text must ADD to the title, not repeat it.`,
  },
  {
    cat: 'Community',
    title: 'Mine my comments',
    text: `Here are comments from my last videos. Group them into: 1) topic requests (with counts), 2) questions people want answered (Part 2 ideas), 3) recurring jokes or characters fans love, 4) complaints (pacing, audio, length). End with 5 video ideas ranked by demand.\n\nComments:\n{comments}`,
  },
  {
    cat: 'Analytics',
    title: 'Weekly analytics read',
    text: `Here is my weekly data from vidIQ / YouTube Studio / TikTok: {paste}.\nWalk the funnel of truth from right to left (income ← deals ← ad revenue & sponsor appeal ← long-form views ← subscribers ← Shorts reach) and tell me the FIRST link that isn't growing. Then give exactly 3 actions for next week. No generic advice.`,
  },
  {
    cat: 'Money',
    title: 'Sponsor integration as a story device',
    text: `Brand: {brand} ({what it does}). Story: {story}.\nWrite 3 integration ideas where the product appears naturally INSIDE the story or my set (not a separate ad read), each with a 20–30 second script in Bahasa Indonesia and a soft CTA. Keep the tone eerie and polished; never break the story's mood with a hard sell.`,
  },
]

export function PromptLibrary() {
  const cats = ['All', ...Array.from(new Set(PROMPTS.map(p => p.cat)))]
  const [cat, setCat] = useState('All')
  const list = PROMPTS.filter(p => cat === 'All' || p.cat === cat)
  return (
    <WidgetFrame emoji="📚" title="Prompt library" hint="Copy, then replace the {curly} parts. Works with Claude for research and structure; vidIQ data pastes into the analytics prompt.">
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${c === cat ? 'border-blood-500 bg-blood-500 text-white' : 'border-ink-600 text-fog-300'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {list.map(p => (
          <details key={p.title} className="group rounded-xl border border-ink-700 bg-ink-900">
            <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2.5">
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-fog-500">{p.cat}</span>
                <span className="block text-sm font-semibold text-fog-100">{p.title}</span>
              </span>
              <span onClick={e => e.preventDefault()}><CopyButton text={p.text} /></span>
            </summary>
            <pre className="whitespace-pre-wrap border-t border-ink-700 px-3 py-2.5 font-mono text-xs leading-relaxed text-fog-300">{p.text}</pre>
          </details>
        ))}
      </div>
    </WidgetFrame>
  )
}
