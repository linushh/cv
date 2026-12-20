<template>
  <div v-if="images && images.length">
    <header class="gallery-header">
      <button
        class="back-button pointer"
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
        :src="image.src"
        :alt="$t('common.imageAlt', [title, index + 1])"
        role="button"
        tabindex="0"
        @click="openPreview(index)"
        @keydown.enter="openPreview(index)"
        @keydown.space.prevent="openPreview(index)"
      />
    </div>

    <footer class="gallery-links">
      <a v-if="frontend" :href="frontend" target="_blank" rel="noopener noreferrer">{{
        frontendName
      }}</a>
      <a v-if="backend" :href="backend" target="_blank" rel="noopener noreferrer">{{
        backendName
      }}</a>
    </footer>

    <Teleport to="body">
      <div
        v-if="currentIndex !== null"
        ref="modal"
        class="modal"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        @click.self="closePreview"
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
            :src="image.src"
            :alt="$t('common.imageAlt', [title, index + 1])"
            :class="{ active: index === currentIndex }"
            role="button"
            tabindex="0"
            @click="openPreview(index)"
            @keydown.enter="openPreview(index)"
            @keydown.space.prevent="openPreview(index)"
          />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script>
import lazyImage from '@/components/lazyImage.vue'

export default {
  components: { lazyImage },

  props: {
    title: { type: String, default: '' },
    images: { type: Array, default: () => [] },
    frontend: { type: String, default: '' },
    backend: { type: String, default: '' },
    frontendName: { type: String, default: '' },
    backendName: { type: String, default: '' },
  },

  emits: ['close'],

  data() {
    return {
      currentIndex: null,
      previouslyFocused: null,
    }
  },

  mounted() {
    document.addEventListener('keydown', this.onKeyDown)
  },

  beforeUnmount() {
    document.removeEventListener('keydown', this.onKeyDown)
  },

  methods: {
    onKeyDown(event) {
      if (this.currentIndex === null) {
        return
      }

      if (event.key === 'Escape') {
        this.closePreview()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        this.nextImage()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        this.previousImage()
      } else if (event.key === 'Tab') {
        this.trapFocus(event)
      }
    },

    trapFocus(event) {
      const modal = this.$refs.modal
      if (!modal) return

      const focusable = [modal, ...modal.querySelectorAll('[tabindex="0"]')]
      const currentIdx = focusable.indexOf(document.activeElement)

      event.preventDefault()
      let nextIdx
      if (currentIdx === -1) {
        nextIdx = event.shiftKey ? focusable.length - 1 : 0
      } else {
        nextIdx = event.shiftKey
          ? (currentIdx - 1 + focusable.length) % focusable.length
          : (currentIdx + 1) % focusable.length
      }
      focusable[nextIdx]?.focus()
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

    openPreview(index) {
      if (this.currentIndex === null) {
        this.previouslyFocused = document.activeElement
        this.currentIndex = index
        this.$nextTick(() => {
          this.$refs.modal?.focus()
        })
      } else {
        this.currentIndex = index
      }
    },

    closePreview() {
      this.currentIndex = null
      this.previouslyFocused?.focus()
      this.previouslyFocused = null
    },
  },
}
</script>

<style scoped>
.gallery-header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: var(--space-4) var(--space-4) var(--space-3) calc(var(--sidebar-width) + var(--space-4));
}

.back-button {
  background-color: var(--color-surface-alt);
  border: none;
  border-radius: var(--radius);
  color: var(--color-on-surface);
  font-size: 1rem;
  padding: 0.5rem 0.8rem;
}

.back-button:hover {
  background-color: var(--color-surface-hover);
}

.gallery-title {
  color: var(--hl-section-title);
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--space-3);
  margin: 0 var(--space-4) var(--space-4) calc(var(--sidebar-width) + var(--space-4));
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
  margin: 0 var(--space-4) var(--space-4) calc(var(--sidebar-width) + var(--space-4));
}

.gallery-links a {
  display: inline-block;
  padding: 0.5rem 0.8rem;
  border-radius: var(--radius);
  background-color: var(--color-surface-alt);
}

.gallery-links a:hover {
  background-color: var(--color-surface-hover);
}

.modal {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: auto;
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
