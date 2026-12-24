import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { education } from '../content/index'
import EducationPage from './EducationPage'

test('shows every education entry', () => {
  render(<EducationPage />)
  expect(screen.getAllByRole('article')).toHaveLength(education.length)
})

test('labels every entry whose degree was not awarded', () => {
  render(<EducationPage />)
  const unfinished = education.filter(
    (entry) => entry.status === 'credits-completed',
  )
  expect(
    screen.getAllByText('All credits completed, degree not awarded'),
  ).toHaveLength(unfinished.length)
})
