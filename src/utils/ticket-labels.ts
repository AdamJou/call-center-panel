import type { TicketStatus, TicketPriority } from '@/types/ticket.types'

export const STATUS_LABELS: Record<TicketStatus, string> = {
  new: 'Nowe',
  in_progress: 'W trakcie',
  closed: 'Zamknięte',
}

export const STATUS_COLORS: Record<TicketStatus, string> = {
  new: 'var(--color-status-new)',
  in_progress: 'var(--color-status-in-progress)',
  closed: 'var(--color-status-closed)',
}

export const STATUSES = Object.keys(STATUS_LABELS) as TicketStatus[]

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: 'Niski',
  medium: 'Średni',
  high: 'Wysoki',
}

export const STATUS_OPTIONS: { value: TicketStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Wszystkie' },
  ...STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] })),
]

export const PRIORITY_ORDER: Record<TicketPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
}

export const STATUS_ORDER: Record<TicketStatus, number> = {
  new: 0,
  in_progress: 1,
  closed: 2,
}
