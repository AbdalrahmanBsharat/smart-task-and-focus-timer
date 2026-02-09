import { useEffect, useRef, useState } from 'react'

// useTimer isolates all the timer logic so our components stay small and focused.
// It exposes:
// - seconds: current elapsed time
// - isRunning: whether the timer is active
// - start, pause, reset: controls
// - setSeconds: optional setter when we need to restore from saved data
export function useTimer(initialSeconds = 0, onTick) {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  // Clean up interval when the hook's owner unmounts.
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const start = () => {
    if (isRunning) return
    setIsRunning(true)

    if (intervalRef.current === null) {
      intervalRef.current = setInterval(() => {
        setSeconds((previousSeconds) => {
          const next = previousSeconds + 1
          if (typeof onTick === 'function') {
            onTick(next)
          }
          return next
        })
      }, 1000)
    }
  }

  const pause = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setIsRunning(false)
  }

  const reset = () => {
    pause()
    setSeconds(0)
    if (typeof onTick === 'function') {
      onTick(0)
    }
  }

  return { seconds, isRunning, start, pause, reset, setSeconds }
}

