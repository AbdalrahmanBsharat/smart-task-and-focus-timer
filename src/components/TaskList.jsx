import { useMemo, useState } from 'react'
import TaskItem from './TaskItem.jsx'
import { useTasks } from '../context/TaskContext.jsx'

// TaskList receives the list of tasks and renders each one.
// It delegates actions back up through the callbacks.
// We use useTasks hook here to access dispatch for clearing completed tasks.
// We also add filtering and sorting by priority using useState and useMemo.
function TaskList({ tasks, onToggleComplete, onDelete, onTimeChange }) {
  const { dispatch } = useTasks()
  const [filterPriority, setFilterPriority] = useState('all')
  const [sortBy, setSortBy] = useState('priority') // priority, time, name

  // Count completed tasks to conditionally show the clear button
  const completedCount = tasks.filter((task) => task.completed).length

  // useMemo optimizes filtering and sorting - only recalculates when tasks, filterPriority, or sortBy change
  const filteredAndSortedTasks = useMemo(() => {
    // Filter by priority
    let filtered = tasks
    if (filterPriority !== 'all') {
      filtered = tasks.filter(
        (task) => (task.priority || 'medium') === filterPriority,
      )
    }

    // Sort tasks
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        const aPriority = priorityOrder[a.priority || 'medium']
        const bPriority = priorityOrder[b.priority || 'medium']
        return bPriority - aPriority // High priority first
      }
      if (sortBy === 'time') {
        return (b.focusedSeconds || 0) - (a.focusedSeconds || 0) // Most time first
      }
      // Sort by name (alphabetical)
      return a.title.localeCompare(b.title)
    })

    return sorted
  }, [tasks, filterPriority, sortBy])

  if (tasks.length === 0) {
    return <p className="empty-state">No tasks yet. Add something to focus on.</p>
  }

  const handleClearCompleted = () => {
    dispatch({ type: 'CLEAR_COMPLETED' })
  }

  return (
    <div className="task-list-container">
      {/* Filter and Sort Controls */}
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="priority-filter" className="filter-label">
            Filter:
          </label>
          <select
            id="priority-filter"
            className="filter-select"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-by" className="filter-label">
            Sort:
          </label>
          <select
            id="sort-by"
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="priority">By Priority</option>
            <option value="time">By Focus Time</option>
            <option value="name">By Name</option>
          </select>
        </div>
      </div>

      <ul className="task-list">
        {filteredAndSortedTasks.length === 0 ? (
          <li className="empty-state">
            No tasks match the current filter. Try a different priority.
          </li>
        ) : (
          filteredAndSortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onTimeChange={onTimeChange}
            />
          ))
        )}
      </ul>
      
      {/* Only show the clear button if there are completed tasks */}
      {completedCount > 0 && (
        <div className="clear-completed-section">
          <button 
            className="clear-completed-button" 
            onClick={handleClearCompleted}
            aria-label={`Clear ${completedCount} completed task${completedCount !== 1 ? 's' : ''}`}
          >
            <span className="clear-completed-icon">🗑️</span>
            <span>Clear Completed ({completedCount})</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskList

