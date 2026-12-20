<template>
  <div v-if="images && images.length">
    <header class="gallery-header">
      <button
        class="back-button surface-button"
        :title="$t('common.back')"
        :aria-label="$t('common.back')"
        @click="$emit('close')"
      >
        <i class="fa-solid fa-arrow-left"></i>
      </button>
      <h2 class="gallery-title">{{ title }}</h2>
    </header>

    <div class="image-grid">
      <lazyImage
        v-for="(image, index) in images"
        :key="index"
        v-keyboard-activate="() => openPreview(index)"
        :src="image.src"
        :alt="$t('common.imageAlt', [title, index + 1])"
        @click="openPreview(index)"
      />
    </div>

    <footer class="gallery-links">
      <a
        v-if="project.frontend"
        class="surface-button"
        :href="project.frontend"
        target="_blank"
        rel="noopener noreferrer"
        >{{ $t(project.frontendNameKey) }}</a
      >
      <a
        v-if="project.backend"
        class="surface-button"
        :href="project.backend"
        target="_blank"
        rel="noopener noreferrer"
        >{{ $t(project.backendNameKey) }}</a
      >
    </footer>

    <imagePreviewModal
      :open="currentIndex !== null"
      :label="title"
      cycle-focus
      navigable
      @close="closePreview"
      @navigate="onNavigate"
    >
      <img
        :src="images[currentIndex].src"
        :alt="$t('common.imageAlt', [title, currentIndex + 1])"
        class="preview"
      />

      <div class="filmstrip">
        <img
          v-for="(image, index) in images"
          :key="index"
          v-keyboard-activate="() => openPreview(index)"
          :src="image.src"
          :alt="$t('common.imageAlt', [title, index + 1])"
          :class="{ active: index === currentIndex }"
          @click="openPreview(index)"
        />
      </div>
    </imagePreviewModal>
  </div>
</template>

<script>
import lazyImage from '@/components/lazyImage.vue'
import imagePreviewModal from '@/components/imagePreviewModal.vue'

export default {
  components: { lazyImage, imagePreviewModal },

  props: {
    project: { type: Object, required: true },
  },

  emits: ['close'],

  data() {
    return {
      currentIndex: null,
    }
  },

  computed: {
    title() {
      return this.$t(this.project.titleKey)
    },

    images() {
      return this.project.images
    },
  },

  methods: {
    openPreview(index) {
      this.currentIndex = index
    },

    closePreview() {
      this.currentIndex = null
    },

    onNavigate(direction) {
      if (direction > 0) {
        this.nextImage()
      } else {
        this.previousImage()
      }
    },

    nextImage() {
      if (this.currentIndex < this.images.length - 1) {
        this.currentIndex++
      }
    },

    previousImage() {
      if (this.currentIndex > 0) {
        this.currentIndex--
      }
    },
  },
}
</script>

<style scoped>
.gallery-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: var(--space-4) var(--space-4) var(--space-3) var(--content-gutter);
}

.back-button {
  color: var(--color-on-surface);
  font-size: 1rem;
  padding: 0.5rem 0.8rem;
  cursor: pointer;
}

.gallery-title {
  color: var(--hl-section-title);
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-3);
  margin: 0 var(--space-4) var(--space-4) var(--content-gutter);
}

.image-grid img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: var(--radius);
  cursor: pointer;
}

.image-grid img:hover {
  outline: 3px solid var(--color-accent);
}

.gallery-links {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  margin: 0 var(--space-4) var(--space-4) var(--content-gutter);
}

.gallery-links a {
  display: inline-block;
  padding: 0.5rem 0.8rem;
}

.preview {
  margin: auto;
  max-width: 80%;
  max-height: 70vh;
  border-radius: var(--radius);
}

.filmstrip {
  display: flex;
  gap: var(--space-2);
  max-width: 90%;
  margin: 0 auto var(--space-3);
  padding: var(--space-1);
  overflow-x: auto;
}

.filmstrip img {
  height: 70px;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: var(--radius);
  cursor: pointer;
  opacity: 0.6;
  flex-shrink: 0;
}

.filmstrip img:hover {
  opacity: 1;
}

.filmstrip img.active {
  outline: 3px solid var(--color-accent);
  opacity: 1;
}

@media (max-width: 768px) {
  .gallery-header,
  .image-grid,
  .gallery-links {
    margin-left: var(--space-3);
    margin-right: var(--space-3);
  }

  .image-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }

  .preview {
    max-width: 92%;
  }
}
</style>
