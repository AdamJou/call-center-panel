const formatter = new Intl.DateTimeFormat('pl-PL', {
  dateStyle: 'long',
  timeStyle: 'short',
})

export function formatDate(isoString: string): string {
  return formatter.format(new Date(isoString))
}
