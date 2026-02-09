import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import StatsDashboard from './components/StatsDashboard.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useTasks } from './context/TaskContext.jsx'
import './App.css'

// App now focuses on layout and passing callbacks down.
// The actual task data and logic live in TaskContext
// (which uses useReducer + useContext under the hood).
function App() {
  const { state, dispatch } = useTasks()
  const { tasks } = state

  const handleAddTask = (title, priority = 'medium') => {
    const newTask = {
      id: crypto.randomUUID(), // unique id for React list keys and updates
      title,
      completed: false,
      focusedSeconds: 0,
      priority: priority || 'medium', // high, medium, low
    }
    dispatch({ type: 'ADD_TASK', payload: newTask })
  }

  const handleToggleTaskComplete = (taskId) => {
    dispatch({ type: 'TOGGLE_TASK_COMPLETE', payload: taskId })
  }

  const handleDeleteTask = (taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId })
  }

  // This callback is passed down into each Timer.
  // Whenever the timer for a given task "ticks", we store the latest
  // focused time in seconds on that specific task.
  const handleTaskTimeChange = (taskId, focusedSeconds) => {
    dispatch({
      type: 'UPDATE_TASK_TIME',
      payload: { id: taskId, focusedSeconds },
    })
  }

  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-top">
          <h1 className="app-title">Smart Task &amp; Focus Timer</h1>
          <ThemeToggle />
        </div>
        <p className="app-subtitle">
          Plan your tasks, then focus deeply on one at a time.
        </p>
      </header>

      <main>
        <section className="panel stats-panel">
          <h2 className="panel-title">📊 Statistics</h2>
          <StatsDashboard />
        </section>

        <section className="panel">
          <h2 className="panel-title">Add a Task</h2>
          <TaskForm onAddTask={handleAddTask} />
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Your Tasks</h2>
            <span className="panel-meta">
              {completedCount}/{tasks.length} completed
            </span>
          </div>
          <TaskList
            tasks={tasks}
            onToggleComplete={handleToggleTaskComplete}
            onDelete={handleDeleteTask}
            onTimeChange={handleTaskTimeChange}
          />
        </section>
      </main>
    </div>
  )
}

export default App
