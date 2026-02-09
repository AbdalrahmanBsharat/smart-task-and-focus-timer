import { useState } from 'react'

// TaskForm is responsible only for:
// - managing the input text locally
// - managing the priority selection locally
// - notifying the parent when the user wants to create a task
// We keep this logic here so the form is reusable and easy to read.
function TaskForm({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (event) => {
    event.preventDefault()

    // Trim to avoid adding empty or whitespace-only tasks
    const trimmedTitle = taskTitle.trim()
    if (!trimmedTitle) return

    // Tell the parent about the new task with its priority
    onAddTask(trimmedTitle, priority)

    // Clear input after adding, reset priority to medium
    setTaskTitle('')
    setPriority('medium')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What do you want to focus on?"
        value={taskTitle}
        onChange={(event) => setTaskTitle(event.target.value)}
      />
      <select
        className="priority-select"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        aria-label="Task priority"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" className="primary-button">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm

