const monthAndYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

// '2025-04' -> 'Apr 2025', '2021' -> '2021', 'present' -> 'Present'
export function formatDate(date: string) {
  if (date === 'present') return 'Present'
  if (!date.includes('-')) return date
  return monthAndYear.format(new Date(date))
}
