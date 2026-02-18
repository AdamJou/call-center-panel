<script setup lang="ts">
import { computed } from 'vue'
import { useTicketsStore } from '@/stores/tickets.store'
import type { TicketStatus } from '@/types/ticket.types'
import { STATUS_LABELS } from '@/utils/ticket-labels'

defineProps<{
  modelValue: TicketStatus | 'all'
}>()

const emit = defineEmits<{
  'update:modelValue': [value: TicketStatus | 'all']
}>()

const store = useTicketsStore()

type TabKey = TicketStatus | 'all'

const tabs = computed(() => {
  const keys: TabKey[] = ['all', 'new', 'in_progress', 'closed']
  return keys.map((key) => ({
    value: key,
    label: key === 'all' ? 'Wszystkie' : STATUS_LABELS[key],
    count: key === 'all' ? store.tickets.length : store.filteredTickets(key).length,
  }))
})
</script>

<template>
  <nav class="filter-tabs" aria-label="Filtruj zgłoszenia po statusie">
    <span class="filter-tabs__title">Zgłoszenia</span>
    <div class="filter-tabs__actions">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="filter-tabs__tab"
        :class="{ 'filter-tabs__tab--active': modelValue === tab.value }"
        :aria-pressed="modelValue === tab.value"
        type="button"
        @click="emit('update:modelValue', tab.value)"
      >
        {{ tab.label }}
        <span class="filter-tabs__count">{{ tab.count }}</span>
      </button>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
.filter-tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $space-md;
  flex-wrap: wrap;

  &__title {
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    color: var(--color-text);
    white-space: nowrap;
  }

  &__actions {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  &__tab {
    display: inline-flex;
    align-items: center;
    gap: $space-xs;
    padding: $space-sm $space-md;
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    font-family: inherit;
    font-size: $font-size-xs;
    font-weight: $font-weight-medium;
    color: var(--color-text-muted);
    cursor: pointer;
    white-space: nowrap;
    border-radius: $radius-md;
    transition:
      background-color var(--transition-fast),
      color var(--transition-fast),
      border-color var(--transition-fast);

    &:hover {
      background-color: var(--color-bg);
      color: var(--color-text);
    }

    &:focus-visible {
      outline: none;
      border-color: var(--color-primary);
    }

    &--active {
      background-color: var(--color-primary-bg);
      border-color: var(--color-primary);
      color: var(--color-primary);
      font-weight: $font-weight-semibold;
    }
  }

  &__count {
    font-size: 11px;
    font-weight: $font-weight-semibold;
    line-height: 1;
    opacity: 0.7;

    .filter-tabs__tab--active & {
      opacity: 1;
    }
  }
}
</style>
