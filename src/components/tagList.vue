<template>
  <div class="tag-list">
    <span
      v-for="(tag, index) in tags"
      :key="tag"
      class="tag"
      :class="variant"
      :style="colorful ? tagColor(index) : null"
      >{{ tag }}</span
    >
  </div>
</template>

<script>
export default {
  props: {
    tags: { type: Array, default: () => [] },
    variant: {
      type: String,
      default: 'accent',
      validator: (value) => ['accent', 'overlay'].includes(value),
    },
    colorful: { type: Boolean, default: false },
  },

  methods: {
    tagColor(index) {
      return { color: `var(--hl-tag-${(index % 6) + 1})` }
    },
  },
}
</script>

<style scoped>
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.tag {
  background-color: var(--color-accent-soft);
  border-radius: 999px;
  color: var(--color-accent);
  font-size: var(--font-size-sm);
  line-height: 1.4;
  padding: var(--space-1) 0.75rem;
}

.tag.overlay {
  background-color: rgba(255, 255, 255, 0.2);
  color: #fff;
}
</style>
