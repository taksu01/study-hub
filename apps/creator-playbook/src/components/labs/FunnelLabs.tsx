import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { NumberField, Segmented, Slider, WidgetFrame, fmt } from '../ui'
import { STAGES, type Stage } from '../../lib/theme'

/* ───────────────── Funnel of Truth: walk-left diagnosis (M0) ───────────────── */

const CHAIN = ['Shorts reach', 'Subscribers', 'Long-form views', 'Ad revenue + sponsor appeal', 'Deals', 'Income'] as const

const FIX: Record<number, { title: string; fixes: string[] }> = {
  // key = index of the first BROKEN node (the one that is not growing while its left neighbour is)
  1: { title: 'Reach is not turning into subscribers', fixes: ['Make the host the hook: same set, same look, recurring cast.', 'Serialize: "Part 2 besok" gives a reason to follow.', 'End Shorts with a reason to follow, not "jangan lupa follow".'] },
  2: { title: 'Subscribers are not turning into long-form views', fixes: ['Every Short gets a spoken CTA plus the related-video link to the matching long-form.', 'Fix packaging: title + thumbnail tests (Module 4).', 'Keep Lane 2 weekly: a gap trains subscribers to stop checking.'] },
  3: { title: 'Long-form views are not turning into money or sponsor appeal', fixes: ['Shift the mix toward ARG/serialized retellings: they earn most of long-form revenue.', 'Keep runtime in the 10–15 min lane, not 47-minute epics.', 'Build conversion proof (clicks, codes) and refresh the media kit.'] },
  4: { title: 'Sponsor appeal is not turning into deals', fixes: ['No replies after ~4 weeks → fix the subject line and targeting.', 'Replies but no close → fix the offer and pricing.', 'Lead every pitch with an integration idea, not a rate card.'] },
  5: { title: 'Deals are closing but income is flat', fixes: ['Check scope: are you giving away usage rights or exclusivity for free?', 'Check payment terms and late invoices.', 'Did affiliate tracking actually work? Test your own link.'] },
}

export function FunnelOfTruth() {
  // Walk left from Deals (index 4) asking "is X growing?"
  const [incomeFlat, setIncomeFlat] = useState<boolean | null>(null)
  const [idx, setIdx] = useState(4)
  const [broken, setBroken] = useState<number | null>(null)

  const reset = () => { setIncomeFlat(null); setIdx(4); setBroken(null) }
  const answer = (growing: boolean) => {
    if (growing) setBroken(idx + 1)
    else if (idx === 0) setBroken(0)
    else setIdx(idx - 1)
  }

  const nodeState = (i: number) => {
    if (broken !== null) {
      if (i === broken) return 'broken'
      if (i < broken) return 'ok'
      return 'idle'
    }
    if (incomeFlat && i > idx) return 'flat'
    if (incomeFlat && i === idx) return 'asking'
    return 'idle'
  }

  return (
    <WidgetFrame
      emoji="🔗"
      title="Funnel of Truth: walk left"
      hint="Income only moves if every link moves. Start at the right, walk left, and find where growth stops."
      actions={<button onClick={reset} className="flex items-center gap-1 text-[11px] font-semibold text-fog-400 hover:text-fog-100"><RotateCcw size={11} /> Restart</button>}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {CHAIN.map((n, i) => {
          const s = nodeState(i)
          const cls =
            s === 'broken' ? 'border-blood-500 bg-blood-900/60 text-blood-300 animate-pulse'
            : s === 'ok' ? 'border-emerald-600/60 bg-emerald-950/30 text-emerald-300'
            : s === 'asking' ? 'border-fog-300 bg-ink-700 text-fog-100'
            : s === 'flat' ? 'border-ink-600 bg-ink-900 text-fog-500 line-through decoration-fog-600'
            : 'border-ink-600 bg-ink-900 text-fog-300'
          return (
            <div key={n} className="flex items-center gap-1.5">
              <span className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold leading-tight ${cls}`}>{n}</span>
              {i < CHAIN.length - 1 && <ArrowRight size={12} className="shrink-0 text-fog-600" />}
            </div>
          )
        })}
      </div>

      <div className="mt-4 rounded-xl border border-ink-600 bg-ink-950 p-4">
        {incomeFlat === null && (
          <>
            <p className="text-sm font-semibold text-fog-100">Is income growing month over month?</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button onClick={() => { setIncomeFlat(false); setBroken(-1) }} className="rounded-lg border border-emerald-600/50 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-950/50">Yes</button>
              <button onClick={() => setIncomeFlat(true)} className="rounded-lg border border-blood-600/50 py-2 text-sm font-semibold text-blood-300 hover:bg-blood-900/50">No, it's flat</button>
            </div>
          </>
        )}
        {incomeFlat && broken === null && (
          <>
            <p className="text-sm font-semibold text-fog-100">Walk left: is <span className="text-blood-300">{CHAIN[idx]}</span> growing?</p>
            <p className="mt-1 text-xs text-fog-400">Compare the last 28 days with the 28 before.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button onClick={() => answer(true)} className="rounded-lg border border-emerald-600/50 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-950/50">Growing</button>
              <button onClick={() => answer(false)} className="rounded-lg border border-blood-600/50 py-2 text-sm font-semibold text-blood-300 hover:bg-blood-900/50">Flat / down</button>
            </div>
          </>
        )}
        {broken === -1 && <p className="text-sm text-fog-200">Nothing is broken. Push the link with the most upside, which is usually conversion (BOFU).</p>}
        {broken === 0 && (
          <div>
            <p className="text-sm font-bold text-blood-300">The break is at the very top: reach itself.</p>
            <ul className="mt-2 space-y-1 text-sm text-fog-200">
              <li>▸ Hooks: cold open, stakes in 3 s (Module 2).</li>
              <li>▸ Topics: run trends through the Brand Filter (Module 5).</li>
              <li>▸ Volume: is the Shorts buffer empty?</li>
            </ul>
          </div>
        )}
        {broken !== null && broken > 0 && (
          <div>
            <p className="text-sm font-bold text-blood-300">Broken link: {CHAIN[broken - 1]} → {CHAIN[broken]}</p>
            <p className="mt-0.5 text-xs text-fog-400">{FIX[broken].title}</p>
            <ul className="mt-2 space-y-1 text-sm text-fog-200">
              {FIX[broken].fixes.map(f => <li key={f}>▸ {f}</li>)}
            </ul>
          </div>
        )}
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── Funnel stages (M1.1) ───────────────── */

const STAGE_DETAIL: Record<Stage, { question: string; metric: string; mine: string; bridge: string }> = {
  tofu: {
    question: '"Who is this, and why should I keep watching?"',
    metric: 'Views, completion rate, shares, new followers',
    mine: '"JANGAN ___" Shorts, ghost-hunting clips, Part 1 of a TikTok series',
    bridge: 'CTA to the long-form: "Cerita lengkapnya di YouTube."',
  },
  mofu: {
    question: '"Do I trust this host enough to give him 15 minutes, again?"',
    metric: 'Watch time, returning viewers, comments, subscribers from long-form',
    mine: '10–15 min ARG retellings, multi-part series, IG "me" content, comment replies',
    bridge: 'A story-native ask: an integration that feels like part of the story.',
  },
  bofu: {
    question: '"Is this worth my click, my money, my sign-up?"',
    metric: 'Clicks, codes used, installs, sign-ups, memberships, deals closed',
    mine: 'Sponsor integrations, affiliate links; planned: memberships, ARG website',
    bridge: 'Proof: the conversion data that makes the next brand say yes.',
  },
}

export function FunnelStages() {
  const [sel, setSel] = useState<Stage>('tofu')
  const st = STAGES[sel]
  const d = STAGE_DETAIL[sel]
  const bands: { s: Stage; y: number; x1: number; x2: number; x3: number; x4: number }[] = [
    { s: 'tofu', y: 0, x1: 0, x2: 300, x3: 250, x4: 50 },
    { s: 'mofu', y: 64, x1: 50, x2: 250, x3: 205, x4: 95 },
    { s: 'bofu', y: 128, x1: 95, x2: 205, x3: 175, x4: 125 },
  ]
  return (
    <WidgetFrame emoji="🔻" title="The three stages" hint="Tap a band. Each stage asks the viewer a different question.">
      <div className="grid items-center gap-4 sm:grid-cols-[220px_1fr]">
        <svg viewBox="0 0 300 192" className="mx-auto w-full max-w-[260px]" role="group" aria-label="Funnel">
          {bands.map(b => {
            const s = STAGES[b.s]
            const on = sel === b.s
            return (
              <g key={b.s} onClick={() => setSel(b.s)} className="cursor-pointer">
                <polygon
                  points={`${b.x1},${b.y} ${b.x2},${b.y} ${b.x3},${b.y + 60} ${b.x4},${b.y + 60}`}
                  fill={s.fill}
                  fillOpacity={on ? 0.85 : 0.22}
                  stroke={s.fill}
                  strokeWidth={on ? 2 : 1}
                />
                <text x="150" y={b.y + 36} textAnchor="middle" fontSize="15" fontWeight="800" fill={on ? '#07080b' : s.fill}>{s.label}</text>
              </g>
            )
          })}
        </svg>
        <div className={`rounded-xl border p-3.5 ${st.border} ${st.bg}`}>
          <p className={`text-xs font-black tracking-wider ${st.text}`}>{st.long}</p>
          <p className="mt-1 text-sm font-semibold text-fog-100">{st.job}</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">The viewer asks</dt><dd className="text-fog-200">{d.question}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">Watch this metric</dt><dd className="text-fog-200">{d.metric}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">My content here</dt><dd className="text-fog-200">{d.mine}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">Bridge to the next stage</dt><dd lang="id" className="text-fog-200">{d.bridge}</dd></div>
          </dl>
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── Brand lens (M1.2) ───────────────── */

const GOALS = {
  awareness: {
    stage: 'tofu' as Stage,
    buys: 'Being seen by a lot of the right people, often around a launch.',
    judge: 'Views, reach, impressions; often priced against a CPM (cost per 1,000 views).',
    assets: 'TikTok Shorts reach, a Short + long-form bundle.',
    typical: 'Energy drinks, food delivery promos, new gaming titles',
    pitch: 'Lead with reach and audience fit: Indonesian 18–35, night owls, horror and mystery.',
  },
  consideration: {
    stage: 'mofu' as Stage,
    buys: 'Being understood and trusted: the product explained inside content people actually watch.',
    judge: 'Watch time, retention through the integration, comment sentiment.',
    assets: 'A 10–15 min ARG retelling with the product as a story device.',
    typical: 'Audiobooks & entertainment apps, audio gear, smart-home',
    pitch: 'Lead with the integration idea: how the product lives inside the story.',
  },
  conversion: {
    stage: 'bofu' as Stage,
    buys: 'Actions: installs, sign-ups, purchases, code redemptions.',
    judge: 'Clicks, codes, installs, cost per acquisition. These often turn into performance or hybrid deals.',
    assets: 'Integration + pinned link + code, plus your past conversion proof.',
    typical: 'VPNs, productivity and tech apps, gaming top-ups',
    pitch: 'Lead with proof: "My last integration drove X clicks." Without proof you are selling hope.',
  },
}

export function BrandLens() {
  const [g, setG] = useState<keyof typeof GOALS>('awareness')
  const d = GOALS[g]
  const st = STAGES[d.stage]
  return (
    <WidgetFrame emoji="🔍" title="Brand lens" hint="Pick what the brand is trying to do this campaign. What they pay for, and how they judge you, changes completely.">
      <Segmented value={g} onChange={setG} options={[{ value: 'awareness', label: 'Awareness' }, { value: 'consideration', label: 'Consideration' }, { value: 'conversion', label: 'Conversion' }]} />
      <div className={`mt-3 rounded-xl border p-3.5 ${st.border} ${st.bg}`}>
        <p className={`text-xs font-black tracking-wider ${st.text}`}>{st.label} for the brand</p>
        <dl className="mt-2 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">What they buy</dt><dd className="text-fog-200">{d.buys}</dd></div>
          <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">How they judge me</dt><dd className="text-fog-200">{d.judge}</dd></div>
          <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">My asset that fits</dt><dd className="text-fog-200">{d.assets}</dd></div>
          <div><dt className="text-[11px] uppercase tracking-wider text-fog-500">Often (varies per campaign)</dt><dd className="text-fog-200">{d.typical}</dd></div>
        </dl>
        <p className="mt-3 border-t border-ink-600 pt-2 text-sm text-fog-100"><strong>Pitch angle:</strong> {d.pitch}</p>
      </div>
    </WidgetFrame>
  )
}

/* ───────────────── Weekly mix balancer (M1.4) ───────────────── */

export function MixBalancer() {
  const [preset, setPreset] = useState<'normal' | 'minimum' | 'custom'>('normal')
  const [c, setC] = useState({ tiktok: 6, youtube: 1, igRepurpose: 4, igMe: 1 })
  const [cta, setCta] = useState(true)
  const [sponsor, setSponsor] = useState(false)

  const applyPreset = (p: typeof preset) => {
    setPreset(p)
    if (p === 'normal') setC({ tiktok: 6, youtube: 1, igRepurpose: 4, igMe: 1 })
    if (p === 'minimum') setC({ tiktok: 3, youtube: 1, igRepurpose: 0, igMe: 0 })
  }
  const upd = (k: keyof typeof c) => (n: number) => { setPreset('custom'); setC(x => ({ ...x, [k]: n })) }

  const tofu = c.tiktok + c.igRepurpose
  const mofu = c.youtube + c.igMe
  const bofu = (sponsor ? 1 : 0)
  const bridges = cta ? c.tiktok : 0
  const max = Math.max(tofu, mofu, bofu, 1)

  const warn: string[] = []
  if (c.tiktok < 3 || c.youtube < 1) warn.push('Below the minimum week (3 TikTok + 1 YouTube). The floor drops when the habit breaks.')
  if (mofu === 0) warn.push('No MOFU: reach with nowhere to land.')
  if (!cta) warn.push('Shorts without a CTA are dead ends. Reach does not reach the money engine.')
  if (c.youtube >= 1 && c.tiktok >= 3 && cta) warn.push(`${c.tiktok} Shorts are pointing at ${c.youtube} long-form. Good: ≥3 Shorts per long-form.`)
  if (!sponsor) warn.push('No BOFU this week. Fine for a week; a month without any conversion ask caps income at AdSense.')

  return (
    <WidgetFrame emoji="⚖️" title="Weekly mix balancer" hint="Set the week, then look at the stage balance. BOFU is a layer on top of posts, not a post type.">
      <Segmented value={preset} onChange={applyPreset} options={[{ value: 'normal', label: 'Normal 6/1/5' }, { value: 'minimum', label: 'Minimum 3/1' }, { value: 'custom', label: 'Custom' }]} />
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <NumberField label="TikTok" value={c.tiktok} onChange={upd('tiktok')} />
        <NumberField label="YouTube long" value={c.youtube} onChange={upd('youtube')} />
        <NumberField label="IG repurpose" value={c.igRepurpose} onChange={upd('igRepurpose')} />
        <NumberField label='IG "me"' value={c.igMe} onChange={upd('igMe')} />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-fog-200">
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={cta} onChange={e => setCta(e.target.checked)} className="accent-blood-500" /> Every Short has a CTA to the long-form</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={sponsor} onChange={e => setSponsor(e.target.checked)} className="accent-blood-500" /> Sponsor / affiliate ask this week</label>
      </div>
      <div className="mt-4 space-y-2">
        {([['tofu', tofu, 'posts'], ['mofu', mofu, 'posts'], ['bofu', bofu, 'asks']] as const).map(([s, n, unit]) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`w-12 text-xs font-black ${STAGES[s].text}`}>{STAGES[s].label}</span>
            <div className="h-5 flex-1 overflow-hidden rounded bg-ink-700">
              <div className={`h-full ${STAGES[s].bar} transition-all`} style={{ width: `${(n / max) * 100}%` }} />
            </div>
            <span className="w-16 text-right font-mono text-xs text-fog-200">{n} {unit}</span>
          </div>
        ))}
        <p className="pl-14 text-[11px] text-fog-400">Bridges (TOFU → MOFU CTAs): <span className="font-mono text-fog-200">{bridges}</span></p>
      </div>
      <ul className="mt-3 space-y-1.5">
        {warn.map(w => <li key={w} className="rounded-lg border border-ink-600 bg-ink-950 px-3 py-2 text-xs leading-relaxed text-fog-200">{w}</li>)}
      </ul>
    </WidgetFrame>
  )
}

/* ───────────────── Conversion leak (M1.5) ───────────────── */

export function ConversionLeak() {
  const [viewers, setViewers] = useState(100_000)
  const [saw, setSaw] = useState(60)
  const [click, setClick] = useState(2)
  const [linkWorks, setLinkWorks] = useState(true)
  const [convert, setConvert] = useState(10)
  const [tracking, setTracking] = useState(true)

  const sawN = viewers * (saw / 100)
  const clickN = sawN * (click / 100)
  const landN = linkWorks ? clickN : 0
  const convN = landN * (convert / 100)
  const reported = tracking ? convN : 0
  const steps = [
    { label: 'Watched the video', n: viewers },
    { label: 'Still there when the CTA came', n: sawN },
    { label: 'Clicked the link', n: clickN },
    { label: 'Landed on a working page', n: landN },
    { label: 'Converted (install / sign-up)', n: convN },
  ]

  return (
    <WidgetFrame emoji="🚰" title="Conversion leak" hint="Illustrative rates, not benchmarks. Move the sliders and see where conversions leak out.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <NumberField label="Viewers" value={viewers} onChange={setViewers} step={1000} />
          <Slider label="Still watching at the CTA" value={saw} min={5} max={100} onChange={setSaw} format={n => `${n}%`} hint="Place the CTA after the payoff peak, not at the end." />
          <Slider label="Click rate on the CTA" value={click} min={0} max={10} step={0.1} onChange={setClick} format={n => `${n}%`} hint="One ask, specific, story-native." />
          <Slider label="Converted after landing" value={convert} min={0} max={50} onChange={setConvert} format={n => `${n}%`} />
          <div className="flex flex-wrap gap-3 text-xs text-fog-200">
            <label className="flex items-center gap-1.5"><input type="checkbox" checked={linkWorks} onChange={e => setLinkWorks(e.target.checked)} className="accent-blood-500" /> Link works</label>
            <label className="flex items-center gap-1.5"><input type="checkbox" checked={tracking} onChange={e => setTracking(e.target.checked)} className="accent-blood-500" /> Tracking works</label>
          </div>
        </div>
        <div className="space-y-1.5">
          {steps.map((s, i) => (
            <div key={s.label}>
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-fog-300">{s.label}</span>
                <span className="font-mono text-fog-100">{fmt(s.n)}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded bg-ink-700">
                <div className={`h-full transition-all ${i === steps.length - 1 ? 'bg-amber-400' : 'bg-blood-500'}`} style={{ width: `${Math.max(0.5, (s.n / viewers) * 100)}%` }} />
              </div>
            </div>
          ))}
          <div className={`mt-3 rounded-xl border p-3 ${tracking ? 'border-emerald-500/40 bg-emerald-950/20' : 'border-blood-500/60 bg-blood-900/40'}`}>
            <p className="text-[11px] uppercase tracking-wider text-fog-400">What the brand's dashboard shows</p>
            <p className="font-mono text-2xl font-bold text-fog-100">{fmt(reported)} <span className="text-sm font-normal text-fog-400">conversions</span></p>
            {!tracking && convN > 0 && (
              <p className="mt-1 text-xs leading-relaxed text-blood-300">
                Real people converted ({fmt(convN)}), but the report says zero. This is how an affiliate campaign can "track zero
                sign-ups", even your own test. Test the link and the tracking before you go live.
              </p>
            )}
          </div>
        </div>
      </div>
    </WidgetFrame>
  )
}
