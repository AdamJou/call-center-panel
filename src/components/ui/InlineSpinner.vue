<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), {
  size: 20,
})
</script>

<template>
  <span
    class="inline-spinner"
    role="status"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <span class="visually-hidden">Ładowanie…</span>
  </span>
</template>

<style lang="scss" scoped>
.inline-spinner {
  display: inline-block;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

.visually-hidden {
  @include visually-hidden;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
