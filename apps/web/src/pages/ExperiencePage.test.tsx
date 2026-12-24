import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import ExperiencePage from './ExperiencePage'
import { experience } from '../content/index'

test('shows featured job titles as second-level headings', () => {
  render(<ExperiencePage />)
  expect(
    screen.getByRole('heading', { level: 2, name: 'Client Executive' }),
  ).toBeInTheDocument()
})

test('shows every job', () => {
  render(<ExperiencePage />)
  expect(screen.getAllByRole('article')).toHaveLength(experience.length)
})
