import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import App from './App.tsx'

test.each([
  ['/', 'Chris Sanga'],
  ['/experience', 'Experience'],
  ['/education', 'Education'],
  ['/certifications', 'Certifications'],
  ['/no-such-page', 'Page not found'],
])('%s shows the heading "%s"', (url, heading) => {
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  )

  expect(
    screen.getByRole('heading', { level: 1, name: heading }),
  ).toBeInTheDocument()
})

test('marks the current page in the menu', () => {
  render(
    <MemoryRouter initialEntries={['/education']}>
      <App />
    </MemoryRouter>,
  )

  expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent(
    'Education',
  )
})
