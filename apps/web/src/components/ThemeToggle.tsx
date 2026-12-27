import { useEffect, useState } from 'react'
import { getTheme, saveTheme } from '../theme/theme'
import type { Theme } from '../theme/theme'
import { MoonIcon, SunIcon } from './ThemeIcons'
import styles from './ThemeToggle.module.css'

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')

    function handleChange() {
      setTheme(getTheme())
    }

    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  const nextTheme = theme === 'light' ? 'dark' : 'light'

  const handleClick = () => {
    setTheme(nextTheme)
    saveTheme(nextTheme)
  }

  return (
    <button
      onClick={handleClick}
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label="Dark theme"
      className={styles.track}
    >
      <span className={styles.thumb}></span>
      <SunIcon />
      <MoonIcon />
    </button>
  )
}

export default ThemeToggle
