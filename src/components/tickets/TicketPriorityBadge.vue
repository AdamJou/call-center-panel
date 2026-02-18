<script setup lang="ts">
import type { TicketPriority } from '@/types/ticket.types'
import { PRIORITY_LABELS } from '@/utils/ticket-labels'

defineProps<{
  priority: TicketPriority
}>()
</script>

<template>
  <span class="priority-label" :class="`priority-label--${priority}`">
    {{ PRIORITY_LABELS[priority] }}
  </span>
</template>

<style lang="scss" scoped>
.priority-label {
  display: inline-flex;
  align-items: center;
  font-size: 10px;
  font-weight: $font-weight-semibold;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  padding: 2px 6px;
  border-radius: $radius-sm;
  white-space: nowrap;

  &--high {
    background-color: var(--color-priority-high-bg);
    color: var(--color-priority-high);
  }

  &--medium {
    background-color: var(--color-priority-medium-bg);
    color: var(--color-priority-medium);
  }

  &--low {
    background-color: var(--color-priority-low-bg);
    color: var(--color-priority-low);
  }
}
</style>
