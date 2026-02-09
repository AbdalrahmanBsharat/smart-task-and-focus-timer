import { useEffect, useState } from 'react'

// Simple reusable hook for syncing a piece of state with localStorage.
// It hides the JSON parsing / stringifying so components stay clean.
export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return defaultValue

    try {
      const stored = window.localStorage.getItem(key)
      if (stored == null) return defaultValue
      return JSON.parse(stored)
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore write errors
    }
  }, [key, value])

  return [value, setValue]
}

