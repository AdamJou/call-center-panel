<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import type { TicketStatus } from '@/types/ticket.types'
import { STATUS_LABELS, STATUS_COLORS, STATUSES } from '@/utils/ticket-labels'

const props = defineProps<{
  modelValue: TicketStatus
  loading?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: TicketStatus]
}>()

const isOpen = ref(false)
const pendingStatus = ref<TicketStatus>(props.modelValue)
const dropdownRef = ref<HTMLElement | null>(null)

watch(
  () => props.modelValue,
  (val) => {
    pendingStatus.value = val
  },
)

function toggle(): void {
  if (props.loading) return
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    pendingStatus.value = props.modelValue
  }
}

function select(status: TicketStatus): void {
  pendingStatus.value = status
}

function confirm(): void {
  if (pendingStatus.value !== props.modelValue) {
    emit('update:modelValue', pendingStatus.value)
  }
  isOpen.value = false
}

function close(): void {
  isOpen.value = false
  pendingStatus.value = props.modelValue
}

function handleClickOutside(event: MouseEvent): void {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    close()
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    close()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="dropdownRef" class="status-dropdown" :class="{ 'status-dropdown--open': isOpen }">
    <button
      type="button"
      class="status-dropdown__trigger"
      :disabled="loading"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      <span
        class="status-dropdown__dot"
        :style="{ backgroundColor: STATUS_COLORS[modelValue] }"
        aria-hidden="true"
      />
      <span class="status-dropdown__text">{{ STATUS_LABELS[modelValue] }}</span>
      <svg
        class="status-dropdown__chevron"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    <Transition name="dropdown">
      <div
        v-if="isOpen"
        class="status-dropdown__menu"
      >
        <ul
          class="status-dropdown__options"
          role="listbox"
          :aria-activedescendant="`status-${pendingStatus}`"
        >
          <li
            v-for="status in STATUSES"
            :id="`status-${status}`"
            :key="status"
            class="status-dropdown__option"
            :class="{ 'status-dropdown__option--selected': status === pendingStatus }"
            role="option"
            :aria-selected="status === pendingStatus"
            @click="select(status)"
          >
            <span
              class="status-dropdown__dot"
              :style="{ backgroundColor: STATUS_COLORS[status] }"
              aria-hidden="true"
            />
            <span class="status-dropdown__option-label">{{ STATUS_LABELS[status] }}</span>
          </li>
        </ul>
        <div class="status-dropdown__footer">
          <button
            type="button"
            class="status-dropdown__save"
            :disabled="pendingStatus === modelValue"
            @click="confirm"
          >
            Zapisz
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
.status-dropdown {
  position: relative;

  &__trigger {
    display: inline-flex;
    align-items: center;
    gap: $space-sm;
    width: 100%;
    padding: $space-sm $space-md;
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    background-color: $color-white;
    font-family: $font-family;
    font-size: $font-size-xs;
    font-weight: $font-weight-medium;
    color: var(--color-text);
    cursor: pointer;
    white-space: nowrap;
    transition:
      border-color var(--transition-fast),
      box-shadow var(--transition-fast);

    &:hover {
      border-color: var(--color-primary-light);
    }

    &:focus-visible {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px rgb(37 99 235 / 0.15);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
    text-align: left;
  }

  &__chevron {
    flex-shrink: 0;
    color: var(--color-text-muted);
    transition: transform var(--transition-fast);

    .status-dropdown--open & {
      transform: rotate(180deg);
    }
  }

  &__menu {
    position: absolute;
    top: calc(100% + $space-xs);
    left: 0;
    z-index: 50;
    width: 100%;
    background-color: $color-white;
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    box-shadow: $shadow-md;
  }

  &__options {
    padding: $space-sm;
    margin: 0;
    list-style: none;
  }

  &__option + &__option {
    margin-top: 2px;
  }

  &__option {
    display: flex;
    align-items: center;
    gap: $space-sm;
    padding: $space-sm;
    font-family: $font-family;
    font-size: $font-size-xs;
    color: var(--color-text);
    cursor: pointer;
    border-radius: $radius-sm;
    transition: background-color var(--transition-fast);

    &:hover {
      background-color: var(--color-primary-bg);
    }

    &--selected {
      font-weight: $font-weight-semibold;
      background-color: var(--color-primary-bg-active);
    }
  }

  &__option-label {
    flex: 1;
  }

  &__footer {
    border-top: 1px solid var(--color-border);
    padding: $space-sm;
  }

  &__save {
    width: 100%;
    padding: $space-sm;
    border: none;
    border-radius: $radius-sm;
    background-color: var(--color-primary);
    font-family: $font-family;
    font-size: $font-size-xs;
    font-weight: $font-weight-semibold;
    color: $color-white;
    cursor: pointer;
    transition:
      background-color var(--transition-fast),
      opacity var(--transition-fast);

    &:hover:not(:disabled) {
      background-color: var(--color-primary-dark);
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }
}

// Transition
.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 150ms ease,
    transform 150ms ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
