import { sha256Hex } from './sha256'

/**
 * Soft access gate. The repo and site are public, so this only keeps casual
 * visitors out; anyone reading the source can get past it.
 *
 * Only the SHA-256 of the access key ships in the bundle, never the key itself.
 * To rotate the key: put the new key's SHA-256 hex here and redeploy.
 * Everyone holding the old key is kicked out on their next check.
 */
const ACCESS_HASH = '18885c3adcf5e4dcf7a638fd9488f9040265fa418764bf8893f289e6e5a32843'

const STORAGE_KEY = 'creatorplaybook:access'

function read(store: () => Storage): string | null {
  try {
    return store().getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function clear(store: () => Storage) {
  try {
    store().removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

const local = () => window.localStorage
const session = () => window.sessionStorage

let memoryGrant = false

/** True when a stored token in either storage matches the current key. */
export function hasAccess(): boolean {
  if (memoryGrant) return true
  for (const store of [session, local]) {
    const token = read(store)
    if (token === ACCESS_HASH) return true
    // A stale or tampered token is removed so it can't linger.
    if (token !== null) clear(store)
  }
  return false
}

/** Checks the key; on success remembers it (localStorage) or keeps it for this tab (sessionStorage). */
export function unlock(key: string, remember: boolean): boolean {
  if (sha256Hex(key.trim()) !== ACCESS_HASH) return false
  try {
    ;(remember ? local : session)().setItem(STORAGE_KEY, ACCESS_HASH)
  } catch {
    // Storage blocked: grant for this page load only.
    memoryGrant = true
  }
  return true
}

export function lock() {
  memoryGrant = false
  clear(local)
  clear(session)
}

export const ACCESS_STORAGE_KEY = STORAGE_KEY
