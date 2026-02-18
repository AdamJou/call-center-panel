<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useTicketsStore } from '@/stores/tickets.store'
import type { TicketStatus } from '@/types/ticket.types'
import TicketsFilterBar from '@/components/tickets/TicketsFilterBar.vue'
import TicketsTable from '@/components/tickets/TicketsTable.vue'
import InlineSpinner from '@/components/ui/InlineSpinner.vue'
import ErrorState from '@/components/ui/ErrorState.vue'

const store = useTicketsStore()
const filter = ref<TicketStatus | 'all'>('all')

const tickets = computed(() => store.filteredTickets(filter.value))

onMounted(() => {
  if (!store.tickets.length) {
    store.fetchTickets()
  }
})
</script>

<template>
  <section class="tickets-view">
    <div class="tickets-view__card">
      <div v-if="store.tickets.length" class="tickets-view__toolbar">
        <TicketsFilterBar v-model="filter" />
      </div>

      <div v-if="store.isLoading" class="tickets-view__loading">
        <InlineSpinner :size="20" />
      </div>

      <ErrorState
        v-else-if="store.error"
        :message="store.error"
        @retry="store.fetchTickets()"
      />

      <TicketsTable v-else :tickets="tickets" />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.tickets-view {
  &__card {
    container-type: inline-size;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    box-shadow: $shadow-md;
    overflow: hidden;

    @container (max-width: #{$bp-md - 1px}) {
      background-color: transparent;
      border: none;
      border-radius: 0;
    }
  }

  &__toolbar {
    padding: $space-md $space-md;
    border-bottom: 1px solid var(--color-border);
  }

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $space-xl;
  }
}
</style>
