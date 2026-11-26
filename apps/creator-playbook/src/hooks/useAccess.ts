import { useCallback, useEffect, useState } from 'react'
import { ACCESS_STORAGE_KEY, hasAccess, lock, unlock } from '../lib/access'

/**
 * Access state for the gate. Re-checks whenever the tab regains focus or
 * another tab changes storage, so clearing the token (or rotating the key
 * and redeploying) kicks the viewer back to the gate.
 */
export function useAccess() {
  const [granted, setGranted] = useState(hasAccess)

  useEffect(() => {
    const recheck = () => setGranted(hasAccess())
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === ACCESS_STORAGE_KEY) recheck()
    }
    const onVisible = () => {
      if (document.visibilityState === 'visible') recheck()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', recheck)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', recheck)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  const tryUnlock = useCallback((key: string, remember: boolean) => {
    const ok = unlock(key, remember)
    if (ok) setGranted(true)
    return ok
  }, [])

  const signOut = useCallback(() => {
    lock()
    setGranted(false)
  }, [])

  return { granted, tryUnlock, signOut }
}
