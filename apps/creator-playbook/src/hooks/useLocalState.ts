import { useEffect, useState } from 'react'

/** useState persisted to localStorage under `creatorplaybook:<key>`. Falls back to memory if storage is blocked. */
export function useLocalState<T>(key: string, initial: T | (() => T)) {
  const storageKey = `creatorplaybook:${key}`
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw !== null) return JSON.parse(raw) as T
    } catch {
      // ignore
    }
    return typeof initial === 'function' ? (initial as () => T)() : initial
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      // ignore
    }
  }, [storageKey, value])

  return [value, setValue] as const
}
