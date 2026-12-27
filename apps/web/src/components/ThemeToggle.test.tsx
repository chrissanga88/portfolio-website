import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import ThemeToggle from './ThemeToggle'

afterEach(() => {
  localStorage.clear()
})

test('Clicking the toggle switches to dark and remembers the choice', () => {
  render(<ThemeToggle />)
  fireEvent.click(screen.getByRole('switch', { name: 'Dark theme' }))

  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(localStorage.getItem('theme')).toBe('dark')
})

test('Opening the page saves nothing', () => {
  render(<ThemeToggle />)
  expect(localStorage.getItem('theme')).toBeNull()
})
