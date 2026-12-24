import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import HomePage from './HomePage'

test('links to the experience page', () => {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  )
  expect(
    screen.getByRole('link', { name: 'See my experience' }),
  ).toHaveAttribute('href', '/experience')
})
