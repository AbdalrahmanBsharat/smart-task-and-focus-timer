import { useEffect } from 'react'
import { useTimer } from '../hooks/useTimer.js'

// Timer focuses only on rendering and wiring up the controls.
// The actual timer logic lives inside the useTimer hook.
function Timer({ initialSeconds = 0, onTimeChange }) {
  const { seconds, isRunning, start, pause, reset, setSeconds } = useTimer(
    initialSeconds,
    onTimeChange,
  )

  // If the initialSeconds prop ever changes (for example after
  // re-loading from localStorage), we sync the hook's state.
  useEffect(() => {
    setSeconds(initialSeconds)
  }, [initialSeconds, setSeconds])

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60)
    const remainingSeconds = totalSeconds % 60
    const paddedSeconds = String(remainingSeconds).padStart(2, '0')
    return `${minutes}:${paddedSeconds}`
  }

  return (
    <div className="timer">
      <span className="timer-display">{formatTime(seconds)}</span>
      <div className="timer-buttons">
        {!isRunning ? (
          <button type="button" className="secondary-button" onClick={start}>
            Start
          </button>
        ) : (
          <button type="button" className="secondary-button" onClick={pause}>
            Pause
          </button>
        )}
        <button type="button" className="secondary-button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default Timer

