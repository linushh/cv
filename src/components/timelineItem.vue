<template>
  <li class="timeline-item">
    <slot />
  </li>
</template>

<style scoped>
.timeline-item {
  display: block;
  margin: 0 0 var(--space-4);
  position: relative;
}

.timeline-item::before {
  background-color: var(--color-accent);
  border: 3px solid var(--color-background);
  border-radius: 50%;
  content: '';
  height: 14px;
  left: calc(-1 * var(--space-4) - 8px);
  position: absolute;
  top: var(--space-3);
  width: 14px;
}

@media (max-width: 768px) {
  .timeline-item::before {
    left: calc(-1 * var(--space-3) - 8px);
  }
}
</style>
