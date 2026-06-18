export function formatDate({ date, showDay = false }: { date: string; showDay: boolean }): string {
  const d = new Date(date)
  d.setDate(d.getDate() + 1)
  if (showDay) {
    return d.toLocaleDateString('en-US', {  month: 'short', year: 'numeric', day: 'numeric' })
  }
  return d.toLocaleDateString('en-US', {  month: 'short', year: 'numeric' })
}
