import { createContext, useContext, useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// ThemeContext manages the app's theme (light/dark mode).
// It uses localStorage to persist the user's preference,
// and provides a simple API for components to toggle themes.
const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  // Load theme preference from localStorage, default to 'light'
  const [storedTheme, setStoredTheme] = useLocalStorage(
    'smart-task-timer:theme',
    'light',
  )
  const [theme, setTheme] = useState(storedTheme)

  // Sync theme with localStorage whenever it changes
  useEffect(() => {
    setStoredTheme(theme)
    // Apply theme class to document root for CSS variable switching
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme, setStoredTheme])

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const value = { theme, toggleTheme, isDark: theme === 'dark' }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// Custom hook to access theme context
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
