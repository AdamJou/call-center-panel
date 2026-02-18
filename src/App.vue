<script setup lang="ts">
</script>

<template>
  <a href="#main" class="skip-link">Przejdź do treści</a>

  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__brand">
        <svg
          class="app-header__icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07
              19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0
              0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0
              0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1
              22 16.92z"
          />
        </svg>
        Call Center
      </RouterLink>
    </div>
  </header>

  <main id="main" class="app-main">
    <RouterView />
  </main>
</template>

<style lang="scss" scoped>
.app-header {
  background-color: var(--color-primary);
  color: $color-white;
  width: 100%;

  &__inner {
    width: 100%;
    max-width: 1080px;
    margin: 0 auto;
    padding: $space-md $space-md;
    display: flex;
    align-items: center;
  }

  &__brand {
    display: inline-flex;
    align-items: center;
    gap: $space-sm;
    color: $color-white;
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    text-decoration: none;
    letter-spacing: -0.01em;

    &:hover {
      color: $color-white;
      opacity: 0.9;
    }
  }

  &__icon {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
  }
}

.app-main {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: $space-lg $space-md;
  flex: 1;
}

:global(#app) {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>
