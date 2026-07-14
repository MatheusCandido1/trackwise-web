export function formatDate({ date, showDay = false }: { date: string; showDay: boolean }): string {
  const d = new Date(date)
  d.setDate(d.getDate() + 1)
  if (showDay) {
    return d.toLocaleDateString('en-US', {  month: 'short', year: 'numeric', day: 'numeric' })
  }
  return d.toLocaleDateString('en-US', {  month: 'short', year: 'numeric' })
}

export function formatTransactionDate(dateString: string): string {
  const date = new Date(dateString)

  const month = date.toLocaleString('en-US', {
    month: 'long',
  })

  const day = date.getDate()
  const year = date.getFullYear()

  const suffix =
    day % 10 === 1 && day !== 11
      ? 'st'
      : day % 10 === 2 && day !== 12
      ? 'nd'
      : day % 10 === 3 && day !== 13
      ? 'rd'
      : 'th'

  return `${month} ${day}${suffix}, ${year}`
}
