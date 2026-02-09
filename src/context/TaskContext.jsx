import { createContext, useContext, useEffect, useReducer } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// We keep all task-related logic in a reducer so it is:
// - predictable (same input -> same output)
// - easy to test and reason about
// - reusable between components through context
const TaskContext = createContext(null)

const initialState = {
  tasks: [],
}

function taskReducer(state, action) {
  switch (action.type) {
    case 'LOAD_TASKS': {
      return { ...state, tasks: action.payload }
    }
    case 'ADD_TASK': {
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
      }
    }
    case 'UPDATE_TASK_PRIORITY': {
      const { id, priority } = action.payload
      const updated = state.tasks.map((task) =>
        task.id === id ? { ...task, priority } : task,
      )
      return { ...state, tasks: updated }
    }
    case 'TOGGLE_TASK_COMPLETE': {
      const updated = state.tasks.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task,
      )
      return { ...state, tasks: updated }
    }
    case 'DELETE_TASK': {
      const remaining = state.tasks.filter((task) => task.id !== action.payload)
      
      return { ...state, tasks: remaining }
    }
    case 'UPDATE_TASK_TIME': {
      const { id, focusedSeconds } = action.payload
      const updated = state.tasks.map((task) =>
        task.id === id ? { ...task, focusedSeconds } : task,
      )
      return { ...state, tasks: updated }
    }
    case 'CLEAR_COMPLETED': {
      // Remove all tasks that are marked as completed
      const remaining = state.tasks.filter((task) => !task.completed)
      return { ...state, tasks: remaining }
    }
    default:
      return state
  }
}

// Provider component that wraps the app.
// It owns the reducer and also takes care of persistence for tasks.
export function TaskProvider({ children }) {
  const [persistedTasks, setPersistedTasks] = useLocalStorage(
    'smart-task-timer:tasks',
    [],
  )
  const [state, dispatch] = useReducer(taskReducer, {
    ...initialState,
    tasks: persistedTasks,
  })

  // Whenever tasks in state change, push them into localStorage
  // via the useLocalStorage hook.
  useEffect(() => {
    setPersistedTasks(state.tasks)
  }, [setPersistedTasks, state.tasks])

  const value = { state, dispatch }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

// Convenience hook so components can easily read / update tasks.
export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return context
}

