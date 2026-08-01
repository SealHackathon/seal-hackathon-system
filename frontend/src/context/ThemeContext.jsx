import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'seal-theme'
const VALID_THEMES = ['light', 'dark', 'system']

function getStoredTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY)

  return VALID_THEMES.includes(savedTheme)
    ? savedTheme
    : 'system'
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getStoredTheme)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)',
    )

    function handleSystemThemeChange(event) {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener(
      'change',
      handleSystemThemeChange,
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleSystemThemeChange,
      )
    }
  }, [])

  const resolvedTheme =
    theme === 'system' ? systemTheme : theme

  useEffect(() => {
    const htmlElement = document.documentElement

    htmlElement.setAttribute(
      'data-theme',
      resolvedTheme,
    )

    htmlElement.style.colorScheme = resolvedTheme
  }, [resolvedTheme])

  function setTheme(newTheme) {
    if (!VALID_THEMES.includes(newTheme)) {
      return
    }

    localStorage.setItem(STORAGE_KEY, newTheme)
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      'useTheme must be used inside ThemeProvider',
    )
  }

  return context
}