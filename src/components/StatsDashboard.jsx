import { useMemo } from 'react'
import { useTasks } from '../context/TaskContext.jsx'

// StatsDashboard demonstrates useMemo for performance optimization.
// We calculate statistics only when the tasks array changes,
// avoiding unnecessary recalculations on every render.
function StatsDashboard() {
  const { state } = useTasks()
  const { tasks } = state

  // useMemo memoizes expensive calculations.
  // The calculations only run when 'tasks' changes.
  // This is a performance optimization for React.
  const stats = useMemo(() => {
    const totalTasks = tasks.length
    const completedTasks = tasks.filter((task) => task.completed).length
    const activeTasks = totalTasks - completedTasks

    // Calculate total focused time in seconds across all tasks
    const totalFocusedSeconds = tasks.reduce(
      (sum, task) => sum + (task.focusedSeconds || 0),
      0,
    )

    // Convert seconds to hours, minutes, seconds for display
    const hours = Math.floor(totalFocusedSeconds / 3600)
    const minutes = Math.floor((totalFocusedSeconds % 3600) / 60)
    const seconds = totalFocusedSeconds % 60

    // Calculate average focused time per task (only for tasks with time > 0)
    const tasksWithTime = tasks.filter((task) => (task.focusedSeconds || 0) > 0)
    const averageSeconds =
      tasksWithTime.length > 0
        ? Math.floor(totalFocusedSeconds / tasksWithTime.length)
        : 0
    const avgMinutes = Math.floor(averageSeconds / 60)
    const avgSeconds = averageSeconds % 60

    // Calculate completion percentage
    const completionPercentage =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    return {
      totalTasks,
      completedTasks,
      activeTasks,
      totalFocusedSeconds,
      hours,
      minutes,
      seconds,
      averageSeconds,
      avgMinutes,
      avgSeconds,
      completionPercentage,
    }
  }, [tasks])

  // Helper function to format time nicely
  const formatTime = (hours, minutes, seconds) => {
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    if (minutes > 0) {
      return `${minutes}m ${seconds}s`
    }
    return `${seconds}s`
  }

  return (
    <div className="stats-dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalTasks}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{stats.completedTasks}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <div className="stat-value">
              {formatTime(stats.hours, stats.minutes, stats.seconds)}
            </div>
            <div className="stat-label">Total Focus Time</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-value">
              {stats.averageSeconds > 0
                ? formatTime(0, stats.avgMinutes, stats.avgSeconds)
                : '0s'}
            </div>
            <div className="stat-label">Avg Focus Time</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-value">{stats.completionPercentage}%</div>
            <div className="stat-label">Completion Rate</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <div className="stat-value">{stats.activeTasks}</div>
            <div className="stat-label">Active Tasks</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsDashboard
