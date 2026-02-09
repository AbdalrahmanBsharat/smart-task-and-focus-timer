import Timer from './Timer.jsx'

// TaskItem represents a single task row.
// It does not know about the whole list; it just receives:
// - the task object
// - callbacks for toggling completion and deleting
// - a callback for when the timer reports updated focused time
function TaskItem({ task, onToggleComplete, onDelete, onTimeChange }) {
  return (
    <li className="task-item">
      <label className="task-item-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
        />
        <span className={task.completed ? 'task-title completed' : 'task-title'}>
          {task.title}
        </span>
      </label>

      <div className="task-item-actions">
        <Timer
          initialSeconds={task.focusedSeconds}
          onTimeChange={(seconds) => onTimeChange(task.id, seconds)}
        />
        <button
          type="button"
          className="secondary-button danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem

