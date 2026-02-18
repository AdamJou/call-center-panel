<script setup lang="ts">
import type { TicketStatus } from '@/types/ticket.types'
import { STATUS_LABELS } from '@/utils/ticket-labels'

defineProps<{
  status: TicketStatus
}>()
</script>

<template>
  <span class="status-label" :class="`status-label--${status}`">
    <span class="status-label__dot" aria-hidden="true" />
    {{ STATUS_LABELS[status] }}
  </span>
</template>

<style lang="scss" scoped>
.status-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: $font-size-xs;
  font-weight: $font-weight-normal;
  color: var(--color-text);
  white-space: nowrap;

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &--new .status-label__dot {
    background-color: var(--color-status-new);
  }

  &--in_progress .status-label__dot {
    background-color: var(--color-status-in-progress);
  }

  &--closed .status-label__dot {
    background-color: var(--color-status-closed);
  }
}
</style>
