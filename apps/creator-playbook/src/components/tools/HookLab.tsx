import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Save, Trash2, XCircle } from 'lucide-react'
import { Check2, CopyButton, TextField, WidgetFrame } from '../ui'
import { useLocalState } from '../../hooks/useLocalState'

export const HOOK_TYPES = [
  {
    id: 'cold-open',
    name: 'Cold-open moment',
    what: 'Start inside the scariest second, then explain. The premise comes after the viewer is already hooked.',
    weak: 'Halo semua, kali ini aku mau cerita tentang seorang penjelajah gua.',
    strong: 'Lubangnya cuma selebar bahu. Dan dari dalam… ada yang balas mengetuk.',
    tip: 'Find the single most frightening frame of the story and open there.',
  },
  {
    id: 'open-loop',
    name: 'Open loop',
    what: 'Ask a question the viewer needs answered, and delay the answer to the end.',
    weak: 'Ini cerita tentang akun misterius yang akhirnya ketahuan siapa pemiliknya.',
    strong: 'Akun ini cuma posting satu kalimat tiap malam. Malam ketujuh, kalimatnya berubah… dan yang baca berhenti tidur.',
    tip: 'Never spoil the answer in the hook ("akhirnya ketahuan"). Promise it.',
  },
  {
    id: 'rule',
    name: 'Rule / prohibition',
    what: 'A forbidden action plus a consequence. The "JANGAN ___" format.',
    weak: 'Ada mitos kalau kita nggak boleh ngitung lantai di gedung tua.',
    strong: 'Jangan hitung lantai di tangga darurat. Kalau hitunganmu lebih satu… jangan naik ke lantai itu.',
    tip: 'The rule must be specific and doable. The viewer should almost want to try it.',
  },
  {
    id: 'real',
    name: '"Could this be real?"',
    what: 'Blur fiction and reality. This is the analog-horror / ARG engine.',
    weak: 'Ini cerita creepypasta yang cukup terkenal di internet.',
    strong: 'Semua orang bilang ini cuma fiksi. Masalahnya… tempat di foto-foto ini beneran ada.',
    tip: 'Never claim something is real when it is not. Raise the question; let the viewer decide.',
  },
  {
    id: 'stakes',
    name: 'Stakes',
    what: 'Someone wants something, and there is a clock or a cost.',
    weak: 'Jadi ceritanya Rendi lagi di rumah kosong, terus dia mau keluar.',
    strong: 'Rendi cuma punya waktu sampai jam tiga pagi. Lewat dari itu, pintunya nggak bisa dibuka lagi… dari dalam.',
    tip: 'Use the recurring cast for fiction. Never make jokes about stakes involving real victims.',
  },
  {
    id: 'interrupt',
    name: 'Pattern interrupt',
    what: 'Break the rhythm (sound, light, a cut) to re-hook mid-video. It works as an opener too.',
    weak: 'Oke, lanjut ke bagian berikutnya ya.',
    strong: '[lampu mati sedetik] …Kalian dengar itu juga, kan?',
    tip: 'Use it at predictable drop-off points (30–60 s in), not randomly.',
  },
  {
    id: 'visual',
    name: 'Visual hook',
    what: 'The first frame does the work before a word is spoken: my face, red light, one eerie object.',
    weak: '[ruangan terang, wajah datar] Jadi ada sebuah taman nasional…',
    strong: '[close-up, lampu merah, aku pegang peta taman yang sobek] Taman nasional ini cuma punya satu aturan: jangan pernah turun ke lubangnya.',
    tip: 'The set is the brand. Beanie, gold glasses, red light: recognizable before the first word.',
  },
] as const

const GREETING = /\b(halo|hai|hello|hi|haloo+)\s+(semua(nya)?|guys|gaes|teman|temen|kawan)/i

const CHECKS = [
  'Starts inside a moment (no greeting, no intro)',
  'Stakes or danger are clear within ~3 seconds',
  'Opens a loop the viewer needs closed',
  'The first frame shows me + one eerie element',
  'Sounds like me (dramatic, poetic, not loud)',
]

interface Draft { id: number; type: string; text: string }

export function HookLab() {
  const [typeId, setTypeId] = useState<string>(HOOK_TYPES[0].id)
  const [text, setText] = useState('')
  const [checks, setChecks] = useState<boolean[]>(CHECKS.map(() => false))
  const [drafts, setDrafts] = useLocalState<Draft[]>('hook-drafts', [])
  const h = HOOK_TYPES.find(x => x.id === typeId)!

  const hasGreeting = GREETING.test(text)
  const firstSentence = text.split(/[.!?…]/)[0]?.trim() ?? ''
  const firstWords = firstSentence ? firstSentence.split(/\s+/).length : 0
  const score = checks.filter(Boolean).length - (hasGreeting ? 2 : 0)

  return (
    <WidgetFrame emoji="🪝" title="Hook Lab" hint="Pick a hook type, compare weak vs strong, then write your own against the checklist. The example lines illustrate the pattern; they are not facts about the real cases.">
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {HOOK_TYPES.map(t => (
          <button
            key={t.id}
            onClick={() => setTypeId(t.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold ${t.id === typeId ? 'border-blood-500 bg-blood-500 text-white' : 'border-ink-600 text-fog-300 hover:border-fog-400'}`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-fog-200">{h.what}</p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-blood-700/60 bg-ink-950 p-3">
          <p className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blood-300"><XCircle size={12} /> Weak</p>
          <p lang="id" className="text-sm italic leading-relaxed text-fog-300">{h.weak}</p>
        </div>
        <div className="rounded-xl border border-emerald-600/40 bg-ink-950 p-3">
          <p className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300"><CheckCircle2 size={12} /> Strong</p>
          <p lang="id" className="text-sm italic leading-relaxed text-fog-100">{h.strong}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-fog-400">💡 {h.tip}</p>

      <div className="mt-5 border-t border-ink-700 pt-4">
        <TextField label={`Write your own (${h.name})`} value={text} onChange={setText} multiline lang="id" placeholder="Tulis hook kamu di sini…" />
        <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
          {hasGreeting && (
            <span className="flex items-center gap-1 rounded-md bg-blood-500/20 px-2 py-1 text-blood-300">
              <AlertTriangle size={11} /> Greeting detected: cut it and start in the moment
            </span>
          )}
          {firstWords > 18 && (
            <span className="flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-1 text-amber-300">
              <AlertTriangle size={11} /> First sentence is {firstWords} words. Can you land it in ~12?
            </span>
          )}
        </div>
        <div className="mt-3 space-y-0.5">
          {CHECKS.map((c, i) => (
            <Check2 key={c} checked={checks[i]} onChange={() => setChecks(x => x.map((v, j) => (j === i ? !v : v)))}>{c}</Check2>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-fog-300">
            Strength: <span className="font-mono text-fog-100">{Math.max(0, score)}/5</span>
            {score >= 4 && !hasGreeting ? ' · film it' : score >= 2 ? ' · one more pass' : ' · rewrite'}
          </p>
          <button
            disabled={!text.trim()}
            onClick={() => { setDrafts(d => [{ id: Date.now(), type: h.name, text: text.trim() }, ...d].slice(0, 40)); setText(''); setChecks(CHECKS.map(() => false)) }}
            className="flex items-center gap-1.5 rounded-lg bg-blood-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blood-400 disabled:opacity-40"
          >
            <Save size={12} /> Save draft
          </button>
        </div>
      </div>

      {drafts.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-fog-400">My hook drafts (this device)</p>
          <ul className="space-y-1.5">
            {drafts.map(d => (
              <li key={d.id} className="flex items-start gap-2 rounded-lg border border-ink-700 bg-ink-900 px-2.5 py-2">
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] uppercase tracking-wider text-fog-500">{d.type}</span>
                  <span lang="id" className="block text-sm italic text-fog-100">{d.text}</span>
                </span>
                <CopyButton text={d.text} label="" />
                <button onClick={() => setDrafts(x => x.filter(y => y.id !== d.id))} aria-label="Delete draft" className="mt-1 text-fog-500 hover:text-blood-300"><Trash2 size={12} /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </WidgetFrame>
  )
}
