export type Theme = 'light' | 'dark'

export function getSavedTheme(): Theme | null {
  try {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null
  } catch {
    // Storage can be blocked; fall back to the system theme
    return null
  }
}

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function getTheme(): Theme {
  return getSavedTheme() ?? getSystemTheme()
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem('theme', theme)
  } catch (error) {
    console.warn('Error saving theme:', error)
  }
}
