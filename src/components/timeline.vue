<template>
  <ol class="timeline">
    <slot />
  </ol>
</template>

<style scoped>
.timeline {
  border-left: 2px solid var(--color-accent-soft);
  list-style: none;
  margin: var(--space-5) auto;
  max-width: 960px;
  padding: 0 var(--space-3) 0 var(--space-4);
}

@media (max-width: 768px) {
  .timeline {
    margin: var(--space-3);
    padding-right: 0;
    padding-left: var(--space-3);
  }
}
</style>
