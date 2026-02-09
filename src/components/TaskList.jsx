import TaskItem from './TaskItem.jsx'
import { useTasks } from '../context/TaskContext.jsx'

// TaskList receives the list of tasks and renders each one.
// It delegates actions back up through the callbacks.
// We use useTasks hook here to access dispatch for clearing completed tasks.
function TaskList({ tasks, onToggleComplete, onDelete, onTimeChange }) {
  const { dispatch } = useTasks()
  
  // Count completed tasks to conditionally show the clear button
  const completedCount = tasks.filter((task) => task.completed).length

  if (tasks.length === 0) {
    return <p className="empty-state">No tasks yet. Add something to focus on.</p>
  }

  const handleClearCompleted = () => {
    dispatch({ type: 'CLEAR_COMPLETED' })
  }

  return (
    <div className="task-list-container">
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onDelete={onDelete}
            onTimeChange={onTimeChange}
          />
        ))}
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

