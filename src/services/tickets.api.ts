import type { Ticket, TicketStatus } from '@/types/ticket.types'

const MOCK_TICKETS: Ticket[] = [
  {
    id: 482910,
    customerName: 'Jan Kowalski',
    subject: 'Problem z logowaniem loremipsumrewrewrewrwerewrfewrfewrewrewrewrewrew',
    description:
      'Nie mogę się zalogować do systemu od wczoraj. Próbowałem resetować hasło, ale link nie przychodzi na maila.',
    priority: 'high',
    status: 'new',
    createdAt: '2024-02-06T10:30:00',
  },
  {
    id: 193748,
    customerName: 'Anna Nowak',
    subject: 'Błąd płatności',
    description:
      'Przy próbie opłacenia faktury pojawia się komunikat "Transakcja odrzucona". Karta jest ważna i ma środki.',
    priority: 'high',
    status: 'in_progress',
    createdAt: '2024-02-05T14:15:00',
  },
  {
    id: 571263,
    customerName: 'Piotr Wiśniewski',
    subject: 'Zmiana danych kontaktowych',
    description: 'Proszę o aktualizację numeru telefonu w systemie na +48 600 100 200.',
    priority: 'low',
    status: 'closed',
    createdAt: '2024-02-04T09:00:00',
  },
  {
    id: 837291,
    customerName: 'Maria Zielińska',
    subject: 'Reklamacja usługi',
    description:
      'Usługa internetowa nie działa prawidłowo od tygodnia. Prędkość jest znacznie niższa niż w umowie.',
    priority: 'high',
    status: 'in_progress',
    createdAt: '2024-02-06T08:45:00',
  },
  {
    id: 264819,
    customerName: 'Tomasz Lewandowski',
    subject: 'Pytanie o fakturę',
    description:
      'Na fakturze za styczeń naliczono dodatkową opłatę 29,99 zł, której nie rozpoznaję. Proszę o wyjaśnienie.',
    priority: 'medium',
    status: 'new',
    createdAt: '2024-02-06T11:20:00',
  },
  {
    id: 619374,
    customerName: 'Katarzyna Kamińska',
    subject: 'Aktywacja nowej karty SIM',
    description:
      'Otrzymałam nową kartę SIM, ale nie mogę jej aktywować przez stronę internetową. Proszę o pomoc.',
    priority: 'medium',
    status: 'new',
    createdAt: '2024-02-05T16:30:00',
  },
  {
    id: 750182,
    customerName: 'Michał Szymański',
    subject: 'Wypowiedzenie umowy',
    description:
      'Chciałbym wypowiedzieć umowę na usługę telewizyjną. Proszę o informację o okresie wypowiedzenia i procedurze.',
    priority: 'low',
    status: 'in_progress',
    createdAt: '2024-02-03T13:00:00',
  },
  {
    id: 328946,
    customerName: 'Agnieszka Wójcik',
    subject: 'Brak dostępu do panelu klienta',
    description:
      'Po ostatniej aktualizacji systemu nie mogę wejść do panelu klienta. Strona wyświetla błąd 503.',
    priority: 'high',
    status: 'new',
    createdAt: '2024-02-06T07:10:00',
  },
  {
    id: 945617,
    customerName: 'Robert Dąbrowski',
    subject: 'Zmiana pakietu',
    description:
      'Chciałbym zmienić pakiet z "Podstawowy" na "Premium". Czy zmiana będzie od następnego okresu rozliczeniowego?',
    priority: 'medium',
    status: 'closed',
    createdAt: '2024-02-01T10:00:00',
  },
  {
    id: 103582,
    customerName: 'Ewa Jankowska',
    subject: 'Problem z aplikacją mobilną',
    description:
      'Aplikacja mobilna crashuje przy próbie otwarcia sekcji "Moje faktury". Telefon: Samsung Galaxy S24, Android 14.',
    priority: 'medium',
    status: 'new',
    createdAt: '2024-02-06T12:00:00',
  },
]

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getTickets(): Promise<Ticket[]> {
  await delay(600)
  return structuredClone(MOCK_TICKETS)
}

export async function patchTicketStatus(id: number, status: TicketStatus): Promise<void> {
  await delay(400)

  const ticket = MOCK_TICKETS.find((t) => t.id === id)
  if (!ticket) {
    throw new Error(`Ticket with ID ${id} not found.`)
  }

  ticket.status = status
}
