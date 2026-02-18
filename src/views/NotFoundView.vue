<script setup lang="ts"></script>

<template>
  <section class="not-found">
    <h1 class="not-found__title">404</h1>
    <p class="not-found__message">Strona, której szukasz, nie istnieje.</p>
    <RouterLink to="/" class="not-found__link">
      ← Wróć do listy zgłoszeń
    </RouterLink>
  </section>
</template>

<style lang="scss" scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $space-2xl;
  text-align: center;

  &__title {
    font-size: 4rem;
    font-weight: $font-weight-bold;
    color: var(--color-primary);
    line-height: 1;
    margin-bottom: $space-sm;
  }

  &__message {
    font-size: $font-size-lg;
    color: var(--color-text-muted);
    margin-bottom: $space-xl;
  }

  &__link {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: var(--color-primary);
    text-decoration: none;
    transition: color var(--transition-fast);

    &:hover {
      color: var(--color-primary-dark);
    }
  }
}
</style>
