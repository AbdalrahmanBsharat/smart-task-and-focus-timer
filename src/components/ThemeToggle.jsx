import { useTheme } from '../context/ThemeContext.jsx'

// ThemeToggle is a simple button component that switches between light and dark themes.
// It uses the useTheme hook to access the theme context and toggle function.
function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useTheme()

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}

export default ThemeToggle
