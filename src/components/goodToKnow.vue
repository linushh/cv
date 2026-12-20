<template>
  <section class="good-to-know">
    <h3 class="title">{{ title }}</h3>
    <p class="text">{{ text }}</p>

    <h4 class="subtitle">{{ technologiesTitle }}</h4>
    <tagList :tags="technologies" colorful />

    <h4 class="subtitle">{{ practicesTitle }}</h4>
    <tagList :tags="practices" colorful />
  </section>
</template>

<script>
import tagList from '@/components/tagList.vue'

export default {
  components: { tagList },

  props: {
    title: { type: String, default: '' },
    text: { type: String, default: '' },
    technologiesTitle: { type: String, default: '' },
    technologies: { type: Array, default: () => [] },
    practicesTitle: { type: String, default: '' },
    practices: { type: Array, default: () => [] },
  },
}
</script>

<style scoped>
.good-to-know {
  background-color: var(--color-card);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  margin: var(--space-5) auto 0;
  max-width: 960px;
  padding: var(--space-4) var(--space-3);
}

.title {
  color: var(--hl-section-title);
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-2);
}

.text {
  color: var(--color-card-text);
  white-space: pre-wrap;
}

.subtitle {
  color: var(--hl-subtitle);
  font-size: var(--font-size-md);
  margin: var(--space-4) 0 var(--space-2);
}

@media (max-width: 768px) {
  .good-to-know {
    margin: var(--space-3) var(--space-3) 0;
  }
}
</style>
