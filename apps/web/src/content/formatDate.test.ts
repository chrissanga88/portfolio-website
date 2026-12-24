import { expect, test } from 'vitest'
import { formatDate } from './formatDate.ts'

test.each([
  ['2025-04', 'Apr 2025'],
  ['2021', '2021'],
  ['present', 'Present'],
])('formats %s as %s', (date, expected) => {
  expect(formatDate(date)).toBe(expected)
})
