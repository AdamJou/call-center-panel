<script setup lang="ts">
import { watch } from 'vue'

export type ToastVariant = 'success' | 'error'

const props = withDefaults(
  defineProps<{
    visible: boolean
    message: string
    variant?: ToastVariant
    duration?: number
  }>(),
  {
    variant: 'success',
    duration: 3000,
  },
)

const emit = defineEmits<{
  close: []
}>()

let timer: ReturnType<typeof setTimeout> | null = null

function startTimer(): void {
  clearTimer()
  if (props.duration > 0) {
    timer = setTimeout(() => emit('close'), props.duration)
  }
}

function clearTimer(): void {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

watch(
  () => props.visible,
  (val) => {
    if (val) startTimer()
    else clearTimer()
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition name="app-toast">
      <div
        v-if="visible"
        class="app-toast"
        :class="`app-toast--${variant}`"
        role="status"
        aria-live="polite"
        @mouseenter="clearTimer"
        @mouseleave="startTimer"
      >
        <svg
          v-if="variant === 'success'"
          class="app-toast__icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <svg
          v-else
          class="app-toast__icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>

        <span class="app-toast__message">{{ message }}</span>

        <button
          type="button"
          class="app-toast__close"
          aria-label="Zamknij"
          @click="emit('close')"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.app-toast {
  position: fixed;
  bottom: $space-xl;
  right: $space-xl;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: $space-sm;
  padding: $space-sm $space-md;
  min-width: 240px;
  max-width: 400px;
  font-family: $font-family;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  border-radius: $radius-md;
  box-shadow: $shadow-md;
  pointer-events: auto;

  &--success {
    background-color: var(--color-status-closed-bg);
    color: var(--color-status-closed);
    border: 1px solid var(--color-status-closed);
  }

  &--error {
    background-color: var(--color-danger-bg);
    color: var(--color-danger);
    border: 1px solid var(--color-danger);
  }

  &__icon {
    flex-shrink: 0;
  }

  &__message {
    flex: 1;
    line-height: 1.4;
  }

  &__close {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: $space-xs;
    border: none;
    border-radius: $radius-sm;
    background: transparent;
    color: inherit;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity var(--transition-fast);

    &:hover {
      opacity: 1;
    }
  }
}
</style>

<style lang="scss">
.app-toast-enter-active {
  transition:
    opacity 250ms cubic-bezier(0.4, 0, 0.2, 1),
    transform 250ms cubic-bezier(0.4, 0, 0.2, 1);
}

.app-toast-leave-active {
  transition:
    opacity 200ms cubic-bezier(0.4, 0, 1, 1),
    transform 200ms cubic-bezier(0.4, 0, 1, 1);
}

.app-toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.app-toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
