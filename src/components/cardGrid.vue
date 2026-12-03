<template>
  <div class="card-grid" :style="{ '--columns': columns }">
    <slot />
  </div>
</template>

<script>
export default {
  props: {
    columns: {
      type: Number,
      default: 1,
    },
  },
}
</script>

<style scoped>
.card-grid {
  display: grid;
  grid-template-columns: repeat(var(--columns, 1), 1fr);
  gap: var(--space-4);
  margin: var(--space-4) auto var(--space-5);
  max-width: 960px;
  padding: 0 var(--space-3);
}

@media (max-width: 768px) {
  .card-grid {
    grid-template-columns: 1fr;
    margin: var(--space-3) auto;
  }
}
</style>
