<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    disabled?: boolean
    loading?: boolean
  }>(),
  {
    variant: 'primary',
    disabled: false,
    loading: false,
  },
)
</script>

<template>
  <button
    class="base-button"
    :class="[
      `base-button--${variant}`,
      { 'base-button--loading': loading },
    ]"
    :disabled="disabled || loading"
    type="button"
  >
    <InlineSpinner v-if="loading" :size="16" />
    <slot />
  </button>
</template>

<script lang="ts">
import InlineSpinner from '@/components/ui/InlineSpinner.vue'
</script>

<style lang="scss" scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $space-xs;
  padding: 6px 16px;
  border: 1px solid transparent;
  border-radius: $radius-md;
  font-family: $font-family;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgb(37 99 235 / 0.15);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--primary {
    background-color: var(--color-primary);
    color: $color-white;

    &:hover:not(:disabled) {
      background-color: var(--color-primary-dark);
    }
  }

  &--secondary {
    background-color: $color-white;
    color: var(--color-text);
    border-color: var(--color-border);

    &:hover:not(:disabled) {
      background-color: var(--color-bg);
    }
  }

  &--ghost {
    background-color: transparent;
    color: var(--color-primary);

    &:hover:not(:disabled) {
      background-color: var(--color-primary-bg);
    }
  }

  &--loading {
    position: relative;
  }
}
</style>
