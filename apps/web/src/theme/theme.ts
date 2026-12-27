export type Theme = 'light' | 'dark'

export function getSavedTheme(): Theme | null {
  const savedTheme = localStorage.getItem('theme')
  return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null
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
  localStorage.setItem('theme', theme)
}
