import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, KeyRound, Lock } from 'lucide-react'

interface Props {
  onUnlock: (key: string, remember: boolean) => boolean
}

export function AccessGate({ onUnlock }: Props) {
  const [key, setKey] = useState('')
  const [remember, setRemember] = useState(true)
  const [show, setShow] = useState(false)
  const [error, setError] = useState(false)
  const [shakeId, setShakeId] = useState(0)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!key.trim()) return
    if (!onUnlock(key, remember)) {
      setError(true)
      setShakeId(n => n + 1)
    }
  }

  return (
    <div className="room-glow min-h-dvh flex items-center justify-center px-4 py-10">
      <form
        key={shakeId}
        onSubmit={submit}
        className={`w-full max-w-sm rounded-2xl border border-ink-700 bg-ink-850/90 p-6 shadow-2xl shadow-black/60 backdrop-blur ${shakeId ? 'shake' : ''}`}
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="flicker flex h-11 w-11 items-center justify-center rounded-xl bg-blood-900 text-2xl ring-1 ring-blood-700">
            🎬
          </span>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-fog-100 leading-tight">Creator Playbook</h1>
            <p className="text-xs text-fog-400">Private study room</p>
          </div>
        </div>

        <label htmlFor="access-key" className="flex items-center gap-1.5 text-sm font-medium text-fog-200 mb-2">
          <KeyRound size={14} className="text-blood-400" /> Access key
        </label>
        <div className="relative">
          <input
            id="access-key"
            type={show ? 'text' : 'password'}
            value={key}
            onChange={e => {
              setKey(e.target.value)
              setError(false)
            }}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            autoFocus
            placeholder="Paste your key"
            aria-invalid={error}
            aria-describedby={error ? 'access-error' : undefined}
            className={`w-full rounded-lg border bg-ink-950 px-3 py-2.5 pr-10 font-mono text-sm text-fog-100 placeholder:text-fog-500 outline-none focus:ring-2 ${
              error ? 'border-blood-500 focus:ring-blood-500/40' : 'border-ink-600 focus:border-fog-400 focus:ring-fog-400/30'
            }`}
          />
          <button
            type="button"
            onClick={() => setShow(s => !s)}
            aria-label={show ? 'Hide key' : 'Show key'}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-fog-400 hover:text-fog-100"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <p id="access-error" role="alert" className="min-h-5 mt-2 text-xs text-blood-300">
          {error ? "That key doesn't open this door." : ''}
        </p>

        <label className="mt-2 flex items-center gap-2 text-sm text-fog-300 select-none cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={e => setRemember(e.target.checked)}
            className="h-4 w-4 accent-blood-500"
          />
          Remember this device
        </label>

        <button
          type="submit"
          disabled={!key.trim()}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blood-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blood-400 disabled:opacity-40 disabled:hover:bg-blood-500 transition-colors"
        >
          <Lock size={15} /> Enter
        </button>

        <a href="../" className="mt-4 block text-center text-xs text-fog-500 hover:text-fog-300">
          ← Back to Study Hub
        </a>
      </form>
    </div>
  )
}
