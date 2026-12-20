<template>
  <div
    class="project-tile"
    role="button"
    tabindex="0"
    @click="$emit('open')"
    @keydown.enter="$emit('open')"
    @keydown.space.prevent="$emit('open')"
  >
    <lazyImage v-if="cover" :src="cover" alt="" class="cover" />

    <div class="overlay">
      <h3 class="title">{{ title }}</h3>
      <p class="image-count">{{ imageCount }}</p>
      <tagList :tags="tags" variant="overlay" />
    </div>
  </div>
</template>

<script>
import lazyImage from '@/components/lazyImage.vue'
import tagList from '@/components/tagList.vue'

export default {
  components: { lazyImage, tagList },

  props: {
    title: { type: String, default: '' },
    imageCount: { type: String, default: '' },
    cover: { type: String, default: '' },
    tags: { type: Array, default: () => [] },
  },

  emits: ['open'],
}
</script>

<style scoped>
.project-tile {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  background-color: var(--color-card);
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition:
    box-shadow var(--transition),
    transform var(--transition);
  aspect-ratio: 16 / 10;
}

.cover {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-tile:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.project-tile:hover .cover {
  transform: scale(1.05);
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1rem;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.9),
    rgba(0, 0, 0, 0.55) 60%,
    rgba(0, 0, 0, 0.25)
  );
}

.title {
  color: white;
  font-size: 1rem;
}

.image-count {
  color: #ccc;
  font-size: var(--font-size-sm);
  margin-bottom: var(--space-2);
}
</style>
