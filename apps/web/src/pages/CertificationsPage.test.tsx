import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { certifications, courses } from '../content/index'
import CertificationsPage from './CertificationsPage'

test('shows certifications and courses at different heading levels', () => {
  render(<CertificationsPage />)
  expect(
    screen.getByRole('heading', { level: 2, name: certifications[0].name }),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('heading', { level: 3, name: courses[0].name }),
  ).toBeInTheDocument()
})

test('shows every certification and course', () => {
  render(<CertificationsPage />)
  expect(screen.getAllByRole('article')).toHaveLength(
    certifications.length + courses.length,
  )
})
