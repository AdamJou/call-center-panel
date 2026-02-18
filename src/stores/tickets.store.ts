import { defineStore } from 'pinia'
import type { Ticket, TicketStatus } from '@/types/ticket.types'
import { getTickets, patchTicketStatus } from '@/services/tickets.api'

export const useTicketsStore = defineStore('tickets', {
  state: () => ({
    tickets: [] as Ticket[],
    isLoading: false,
    error: null as string | null,
  }),

  getters: {
    getTicketById: (state) => {
      return (id: number): Ticket | undefined => state.tickets.find((t) => t.id === id)
    },

    filteredTickets: (state) => {
      return (status: TicketStatus | 'all'): Ticket[] => {
        if (status === 'all') return state.tickets
        return state.tickets.filter((t) => t.status === status)
      }
    },
  },

  actions: {
    async fetchTickets() {
      this.isLoading = true
      this.error = null

      try {
        this.tickets = await getTickets()
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch tickets.'
        this.error = message
        console.error('[TicketsStore] fetchTickets:', err)
      } finally {
        this.isLoading = false
      }
    },

    async updateTicketStatus(id: number, status: TicketStatus) {
      const ticket = this.tickets.find((t) => t.id === id)
      if (!ticket) {
        throw new Error(`Ticket with ID ${id} not found in store.`)
      }

      const previousStatus = ticket.status

      try {
        await patchTicketStatus(id, status)
        ticket.status = status
      } catch (err) {
        ticket.status = previousStatus
        const message = err instanceof Error ? err.message : 'Failed to update ticket status.'
        console.error('[TicketsStore] updateTicketStatus:', err)
        throw new Error(message)
      }
    },
  },
})
