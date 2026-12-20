<template>
  <div class="card">
    <lazyImage
      v-if="image"
      :src="image"
      class="img"
      :class="imageVariant"
      :alt="title"
      role="button"
      tabindex="0"
      @click="showPreview"
      @keydown.enter="showPreview"
      @keydown.space.prevent="showPreview"
    />

    <div class="container">
      <h4 :style="titleHighlight ? { color: 'var(--hl-title)' } : null">
        <b>
          {{ title }}
        </b>
      </h4>
      <p class="margin-ten">{{ text }}</p>
    </div>

    <Teleport to="body">
      <div
        v-if="isPreviewOpen"
        ref="modal"
        class="modal"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        @click.self="closePreview"
      >
        <img :src="image" :alt="title" :class="imageVariant" />
      </div>
    </Teleport>
  </div>
</template>

<script>
import lazyImage from '@/components/lazyImage.vue'

export default {
  components: { lazyImage },

  props: {
    text: { type: String, default: '' },
    title: { type: String, default: '' },
    image: { type: String, default: '' },
    imageVariant: {
      type: String,
      default: 'photo',
      validator: (value) => ['photo', 'logo'].includes(value),
    },
    titleHighlight: { type: Boolean, default: false },
  },

  data() {
    return {
      isPreviewOpen: false,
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
      if (event.key === 'Escape' && this.isPreviewOpen) {
        this.closePreview()
      } else if (event.key === 'Tab' && this.isPreviewOpen) {
        // Focus trap: modal has no focusable children, keep focus on container
        event.preventDefault()
        this.$refs.modal?.focus()
      }
    },

    showPreview() {
      this.previouslyFocused = document.activeElement
      this.isPreviewOpen = true
      this.$nextTick(() => {
        this.$refs.modal?.focus()
      })
    },

    closePreview() {
      this.isPreviewOpen = false
      this.previouslyFocused?.focus()
      this.previouslyFocused = null
    },
  },
}
</script>

<style scoped>
.margin-ten {
  margin: var(--space-2) 0;
  white-space: pre-wrap;
  color: var(--color-card-text);
}

.card {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;

  box-shadow: var(--shadow-card);
  transition: box-shadow var(--transition);
  border-radius: var(--radius);
  background-color: var(--color-card);
  padding: var(--space-2);
  max-width: 960px;
}

.card:hover {
  box-shadow: var(--shadow-card-hover);
}

.container {
  padding: var(--space-1) var(--space-3);
  display: flex;
  flex-direction: column;
  align-items: center;
  width: auto;
}

.img {
  background-color: var(--color-surface-alt);
  border-radius: var(--radius);
  aspect-ratio: 16 / 10;
  width: 100%;
  max-width: 560px;
  object-fit: cover;
  cursor: pointer;
  transition: transform var(--transition);
}

.img:hover {
  transform: translateY(-2px);
}

.img.logo {
  aspect-ratio: auto;
  width: 350px;
  height: 220px;
  object-fit: contain;
}

.modal {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
}

.modal img {
  max-width: 90%;
  max-height: 90%;
  border-radius: var(--radius);
}

@media (max-width: 768px) {
  .img.logo {
    width: 100%;
    height: 140px;
  }
}
</style>
