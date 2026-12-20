<template>
  <div class="card">
    <lazyImage
      v-if="image"
      v-keyboard-activate="showPreview"
      :src="image"
      class="img"
      :class="imageVariant"
      :alt="title"
      @click="showPreview"
    />

    <div class="container">
      <h4 :class="{ 'title-highlight': titleHighlight }">
        <b>
          {{ title }}
        </b>
      </h4>
      <p class="margin-ten">{{ text }}</p>
    </div>

    <imagePreviewModal :open="isPreviewOpen" :label="title" centered @close="isPreviewOpen = false">
      <img :src="image" :alt="title" class="preview-image" />
    </imagePreviewModal>
  </div>
</template>

<script>
import lazyImage from '@/components/lazyImage.vue'
import imagePreviewModal from '@/components/imagePreviewModal.vue'

export default {
  components: { lazyImage, imagePreviewModal },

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
    }
  },

  methods: {
    showPreview() {
      this.isPreviewOpen = true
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

.title-highlight {
  color: var(--hl-title);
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

.preview-image {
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
