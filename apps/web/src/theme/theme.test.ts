import { afterEach, expect, test, vi } from 'vitest'
import { getTheme, saveTheme } from './theme'

function setSystemTheme(theme: 'light' | 'dark') {
  vi.stubGlobal('matchMedia', () => ({
    matches: theme === 'dark',
  }))
}

afterEach(() => {
  localStorage.clear()
  vi.unstubAllGlobals()
})

test('uses the saved theme over the system theme', () => {
  localStorage.setItem('theme', 'light')
  setSystemTheme('dark')
  expect(getTheme()).toBe('light')
})

test('should return the dark system theme', () => {
  setSystemTheme('dark')
  expect(getTheme()).toBe('dark')
})

test('should return the light system theme', () => {
  setSystemTheme('light')
  expect(getTheme()).toBe('light')
})

test('uses the system theme if saved theme is invalid', () => {
  localStorage.setItem('theme', 'purple')
  setSystemTheme('dark')
  expect(getTheme()).toBe('dark')
})

test('uses the system theme if storage is blocked', () => {
  vi.stubGlobal('localStorage', {
    getItem: () => {
      throw new Error('Storage is blocked')
    },
    clear: () => {},
  })
  setSystemTheme('dark')
  expect(getTheme()).toBe('dark')
})

test('does not crash if the theme cannot be saved', () => {
  vi.stubGlobal('localStorage', {
    setItem: () => {
      throw new Error('Storage is blocked')
    },
    clear: () => {},
  })
  expect(() => saveTheme('dark')).not.toThrow()
})
