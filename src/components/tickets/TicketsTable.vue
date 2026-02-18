<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Ticket } from '@/types/ticket.types'
import TicketStatusBadge from '@/components/tickets/TicketStatusBadge.vue'
import TicketPriorityBadge from '@/components/tickets/TicketPriorityBadge.vue'
import { PRIORITY_ORDER, STATUS_ORDER } from '@/utils/ticket-labels'
import { formatDate } from '@/utils/datetime'

type SortableKey = keyof Pick<Ticket, 'id' | 'subject' | 'customerName' | 'priority' | 'status'>
type SortDirection = 'asc' | 'desc'

interface ColumnDef {
  key: SortableKey
  label: string
}

const COLUMNS: readonly ColumnDef[] = [
  { key: 'id', label: 'ID' },
  { key: 'subject', label: 'Temat' },
  { key: 'customerName', label: 'Klient' },
  { key: 'priority', label: 'Priorytet' },
  { key: 'status', label: 'Status' },
] as const

const props = defineProps<{
  tickets: Ticket[]
}>()

const router = useRouter()

const sortKey = ref<SortableKey>('id')
const sortDir = ref<SortDirection>('asc')

function toggleSort(key: SortableKey): void {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDir.value = 'asc'
  }
}

function compareTickets(a: Ticket, b: Ticket, key: SortableKey): number {
  switch (key) {
    case 'id':
      return a.id - b.id
    case 'subject':
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    case 'customerName':
      return a.customerName.localeCompare(b.customerName, 'pl')
    case 'priority':
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    case 'status':
      return STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
  }
}

const sortedTickets = computed<Ticket[]>(() => {
  const dir = sortDir.value === 'asc' ? 1 : -1
  return [...props.tickets].sort((a, b) => compareTickets(a, b, sortKey.value) * dir)
})

function goToTicket(id: number): void {
  router.push({ name: 'ticket-details', params: { id } })
}
</script>

<template>
  <div class="tickets-table-wrapper">
    <table v-if="tickets.length" class="tickets-table">
      <caption class="visually-hidden">
        Lista zgłoszeń klientów
      </caption>
      <thead>
        <tr>
          <th
            v-for="col in COLUMNS"
            :key="col.key"
            scope="col"
            class="tickets-table__th--sortable"
            :aria-sort="sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'"
            @click="toggleSort(col.key)"
          >
            {{ col.label }}
            <span class="tickets-table__sort-icon" :class="{ 'tickets-table__sort-icon--active': sortKey === col.key }">
              <template v-if="sortKey === col.key">
                {{ sortDir === 'asc' ? '↑' : '↓' }}
              </template>
              <template v-else>↕</template>
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="ticket in sortedTickets"
          :key="ticket.id"
          class="tickets-table__row"
          :data-priority="ticket.priority"
          @click="goToTicket(ticket.id)"
        >
          <td data-label="ID">
            <RouterLink
              :to="{ name: 'ticket-details', params: { id: ticket.id } }"
              class="tickets-table__link"
              @click.stop
            >
              #{{ ticket.id }}
            </RouterLink>
          </td>
          <td data-label="Temat">
            <div class="tickets-table__subject-cell">
              <span class="tickets-table__subject">{{ ticket.subject }}</span>
              <span class="tickets-table__date">{{ formatDate(ticket.createdAt) }}</span>
            </div>
          </td>
          <td data-label="Klient">{{ ticket.customerName }}</td>
          <td data-label="Priorytet">
            <TicketPriorityBadge :priority="ticket.priority" />
          </td>
          <td data-label="Status">
            <TicketStatusBadge :status="ticket.status" />
          </td>
        </tr>
      </tbody>
    </table>

    <div v-else class="tickets-table__empty">
      <p>Brak zgłoszeń do wyświetlenia.</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.visually-hidden {
  @include visually-hidden;
}

.tickets-table-wrapper {
  container-type: inline-size;
  overflow-x: auto;
}

.tickets-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;

  th:nth-child(1) { width: 60px; }
  th:nth-child(2) { width: 35%; }
  th:nth-child(3) { width: 20%; }
  th:nth-child(4) { width: 110px; }
  th:nth-child(5) { width: 120px; }

  th {
    padding: 8px $space-md;
    text-align: left;
    font-size: 11px;
    font-weight: $font-weight-semibold;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    white-space: nowrap;
    border-bottom: 1px solid var(--color-border);
    background-color: var(--color-bg);
  }

  &__th--sortable {
    cursor: pointer;
    user-select: none;
    transition: color var(--transition-fast);

    &:hover {
      color: var(--color-text);
    }
  }

  &__sort-icon {
    display: inline-block;
    width: 1em;
    text-align: center;
    font-size: 10px;
    opacity: 0.35;
    transition: opacity var(--transition-fast);

    &--active {
      opacity: 1;
      color: var(--color-primary);
    }
  }

  td {
    padding: 8px $space-md;
    font-size: $font-size-xs;
    color: var(--color-text);
    border-bottom: 1px solid var(--color-border);
    vertical-align: middle;
  }

  &__row {
    cursor: pointer;
    transition: background-color var(--transition-fast);

    &:hover {
      background-color: var(--color-primary-bg);
    }

    &:last-child td {
      border-bottom: none;
    }
  }

  &__link {
    font-weight: $font-weight-semibold;
    color: var(--color-primary);
    text-decoration: none;
    white-space: nowrap;
  }

  &__subject-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-width: 320px;
  }

  &__subject {
    font-weight: $font-weight-medium;
    font-size: $font-size-xs;
    color: var(--color-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__date {
    font-size: 10px;
    color: var(--color-text-muted);
  }

  &__empty {
    padding: $space-2xl;
    text-align: center;
    color: var(--color-text-muted);
    font-size: $font-size-sm;
  }
}

// Card layout
@container (max-width: #{$bp-md - 1px}) {
  .tickets-table {
    table-layout: auto;

    thead {
      @include visually-hidden;
    }

    tbody {
      display: grid;
      gap: $space-sm;
      padding: $space-sm;
    }

    tr {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-rows: auto auto auto auto;
      grid-template-areas:
        'id       status'
        'subject  subject'
        'client   priority'
        'meta     meta';
      gap: $space-xs $space-md;
      padding: $space-md;
      padding-left: calc($space-md + 8px);
      background-color: var(--color-surface);
      border-radius: $radius-md;
      border: 1px solid var(--color-border);
      border-left: 8px solid var(--color-priority-low);
      box-shadow: $shadow-sm;

      &[data-priority='high'] {
        border-left-color: var(--color-priority-high);
      }

      &[data-priority='medium'] {
        border-left-color: var(--color-priority-medium);
      }

      &[data-priority='low'] {
        border-left-color: var(--color-priority-low);
      }
    }

    td {
      padding: 0;
      border-bottom: none;
      font-size: $font-size-sm;

      &::before {
        display: none;
      }
    }

    // ID
    td:nth-child(1) {
      grid-area: id;
      font-size: $font-size-xs;
      font-weight: $font-weight-semibold;
      color: var(--color-text-muted);
    }

    .tickets-table__link {
      pointer-events: none;
      color: inherit;
      text-decoration: none;
    }

    // Subject
    td:nth-child(2) {
      grid-area: subject;
      min-width: 0;
    }

    .tickets-table__subject-cell {
      max-width: 100%;
    }

    .tickets-table__subject {
      font-size: $font-size-sm;
      font-weight: $font-weight-semibold;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tickets-table__date {
      font-size: $font-size-xs;
    }

    // Client
    td:nth-child(3) {
      grid-area: client;
      font-size: $font-size-xs;
      color: var(--color-text-muted);
      align-self: center;
    }

    // Priority
    td:nth-child(4) {
      grid-area: priority;
      justify-self: end;
      align-self: center;
    }

    // Status
    td:nth-child(5) {
      grid-area: status;
      justify-self: end;
      align-self: start;
    }
  }
}
</style>
