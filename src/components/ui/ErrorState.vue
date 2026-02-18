<script setup lang="ts">
defineProps<{
  message?: string
}>()

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="error-state" role="alert">
    <svg
      class="error-state__icon"
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>

    <p class="error-state__message">
      {{ message || 'Wystąpił nieoczekiwany błąd.' }}
    </p>

    <button class="error-state__retry" type="button" @click="emit('retry')">
      Spróbuj ponownie
    </button>
  </div>
</template>

<style lang="scss" scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $space-md;
  padding: $space-2xl $space-lg;
  text-align: center;

  &__icon {
    color: var(--color-danger);
  }

  &__message {
    color: var(--color-text-muted);
    font-size: $font-size-base;
    max-width: 400px;
  }

  &__retry {
    padding: $space-sm $space-lg;
    background-color: var(--color-primary);
    color: $color-white;
    border: none;
    border-radius: $radius-md;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    cursor: pointer;
    transition: background-color var(--transition-fast);

    &:hover {
      background-color: var(--color-primary-dark);
    }
  }
}
</style>
