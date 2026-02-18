<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useTicketsStore } from '@/stores/tickets.store'
import type { TicketStatus } from '@/types/ticket.types'
import { formatDate } from '@/utils/datetime'
import TicketPriorityBadge from '@/components/tickets/TicketPriorityBadge.vue'
import StatusDropdown from '@/components/ui/StatusDropdown.vue'
import AppToast from '@/components/ui/AppToast.vue'

const props = defineProps<{
  id: number
}>()

const store = useTicketsStore()

const ticket = computed(() => store.getTicketById(props.id))
const selectedStatus = ref<TicketStatus>('new')
const isSaving = ref(false)
const saveError = ref<string | null>(null)
const saveSuccess = ref(false)

function syncStatus() {
  if (ticket.value) {
    selectedStatus.value = ticket.value.status
  }
  saveError.value = null
  saveSuccess.value = false
}

watch(() => props.id, syncStatus)

onMounted(() => {
  if (!store.tickets.length) {
    store.fetchTickets().then(syncStatus)
  } else {
    syncStatus()
  }
})

async function handleStatusChange(status: TicketStatus): Promise<void> {
  if (!ticket.value || status === ticket.value.status) return

  selectedStatus.value = status
  isSaving.value = true
  saveError.value = null
  saveSuccess.value = false

  try {
    await store.updateTicketStatus(props.id, status)
    saveSuccess.value = true
  } catch (err) {
    saveError.value = err instanceof Error ? err.message : 'Nie udało się zapisać.'
    if (ticket.value) selectedStatus.value = ticket.value.status
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <section class="ticket-details">
    <RouterLink to="/" class="ticket-details__back">
      ← Powrót do listy
    </RouterLink>

    <template v-if="store.isLoading">
      <div class="ticket-details__loading">
        <p>Ładowanie zgłoszenia…</p>
      </div>
    </template>

    <template v-else-if="!ticket">
      <div class="ticket-details__not-found">
        <h2>Nie znaleziono zgłoszenia</h2>
        <p>Zgłoszenie o ID #{{ id }} nie istnieje.</p>
      </div>
    </template>

    <template v-else>
      <div class="ticket-details__top-bar">
        <div class="ticket-details__top-item">
          <span class="ticket-details__top-label">Kod zgłoszenia</span>
          <span class="ticket-details__top-value">#{{ ticket.id }}</span>
        </div>
        <div class="ticket-details__top-item ticket-details__top-item--subject">
          <span class="ticket-details__top-label">Temat</span>
          <span class="ticket-details__top-value ticket-details__top-value--subject">{{ ticket.subject }}</span>
        </div>
        <div class="ticket-details__top-item">
          <span class="ticket-details__top-label">Priorytet</span>
          <span class="ticket-details__top-value"><TicketPriorityBadge :priority="ticket.priority" /></span>
        </div>
        <StatusDropdown
          class="ticket-details__status-action"
          :model-value="selectedStatus"
          :loading="isSaving"
          @update:model-value="handleStatusChange"
        />
      </div>

      <p v-if="saveError" class="ticket-details__feedback ticket-details__feedback--error" role="alert">
        {{ saveError }}
      </p>

      <AppToast
        :visible="saveSuccess"
        message="Status został zaktualizowany."
        variant="success"
        @close="saveSuccess = false"
      />

      <div class="ticket-details__card">
        <span class="ticket-details__date">{{ formatDate(ticket.createdAt) }}</span>
        <dl class="ticket-details__info">
          <div class="ticket-details__info-row">
            <dt>Klient</dt>
            <dd>{{ ticket.customerName }}</dd>
          </div>
          <div class="ticket-details__info-row ticket-details__info-row--full">
            <dt>Opis</dt>
            <dd>{{ ticket.description }}</dd>
          </div>
        </dl>
      </div>
    </template>
  </section>
</template>

<style lang="scss" scoped>
.ticket-details {
  &__back {
    display: inline-flex;
    align-items: center;
    gap: $space-xs;
    margin-bottom: $space-lg;
    font-size: $font-size-xs;
    font-weight: $font-weight-medium;
    color: var(--color-primary);
    text-decoration: none;
    transition: color var(--transition-fast);

    &:hover {
      color: var(--color-primary-dark);
    }
  }

  &__loading,
  &__not-found {
    padding: $space-2xl;
    text-align: center;
    color: var(--color-text-muted);
  }

  &__not-found h2 {
    font-size: $font-size-xs;
    font-weight: $font-weight-semibold;
    color: var(--color-text);
    margin-bottom: $space-sm;
  }

  &__top-bar {
    display: flex;
    flex-wrap: wrap;
    gap: $space-lg;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    padding: $space-md $space-lg;
    margin-bottom: $space-lg;
    box-shadow: $shadow-md;
    container-type: inline-size;
  }

  &__top-item {
    display: flex;
    flex-direction: column;
    gap: $space-xs;
    min-width: 0;

    &--subject {
      flex: 1 1 22rem;
    }
  }

  &__status-action {
    margin-left: auto;
    align-self: center;
    width: 170px;

    @container (max-width: #{$bp-md - 1px}) {
      flex: 1 0 170px;
      width: auto;
    }
  }

  &__top-label {
    font-size: $font-size-xs;
    font-weight: $font-weight-normal;
    color: var(--color-text-muted);
  }

  &__top-value {
    font-size: $font-size-xs;
    font-weight: $font-weight-semibold;
    color: var(--color-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &--subject {
      display: block;
      max-inline-size: 100%;
    }
  }

  &__card {
    position: relative;
    background-color: var(--color-surface);
    border-radius: var(--radius-lg);
    border: 1px solid var(--color-border);
    box-shadow: $shadow-md;
    padding: $space-lg;
    margin-bottom: $space-lg;
  }

  &__date {
    position: absolute;
    top: $space-md;
    right: $space-lg;
    font-size: $font-size-xs;
    color: var(--color-text-muted);
  }

  &__info {
    container-type: inline-size;
    display: grid;
    gap: $space-md;

    @container (min-width: 500px) {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__info-row {
    display: flex;
    flex-direction: column;
    gap: $space-xs;

    &--full {
      @container (min-width: 500px) {
        grid-column: 1 / -1;
      }
    }

    dt {
      font-size: $font-size-xs;
      font-weight: $font-weight-normal;
      color: var(--color-text-muted);
    }

    dd {
      font-size: $font-size-xs;
      color: var(--color-text);
      line-height: 1.6;
    }
  }

  &__feedback {
    margin-bottom: $space-sm;
    font-size: $font-size-xs;
    font-weight: $font-weight-medium;
    padding: $space-sm $space-md;
    border-radius: $radius-md;

    &--error {
      background-color: var(--color-danger-bg);
      color: var(--color-danger);
    }
  }
}
</style>
