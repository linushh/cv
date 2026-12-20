<template>
  <Teleport to="body">
    <div
      v-if="open"
      ref="modal"
      class="preview-modal"
      :class="{ centered }"
      role="dialog"
      aria-modal="true"
      :aria-label="label"
      tabindex="-1"
      @click.self="$emit('close')"
    >
      <slot></slot>
    </div>
  </Teleport>
</template>

<script>
export default {
  props: {
    open: { type: Boolean, default: false },
    label: { type: String, default: '' },
    // true: Tab cycles through the modal's focusable elements (galleries);
    // false: Tab stays on the modal container (single image, no focusable children).
    cycleFocus: { type: Boolean, default: false },
    // true: ArrowLeft/ArrowRight emit 'navigate' with -1/+1.
    navigable: { type: Boolean, default: false },
    // true: center the content both axes (single image); false: column layout
    // with the content scrollable (image + filmstrip).
    centered: { type: Boolean, default: false },
  },

  emits: ['close', 'navigate'],

  data() {
    return {
      previouslyFocused: null,
    }
  },

  watch: {
    open(isOpen) {
      if (isOpen) {
        this.previouslyFocused = document.activeElement
        this.$nextTick(() => {
          this.$refs.modal?.focus()
        })
      } else {
        this.previouslyFocused?.focus()
        this.previouslyFocused = null
      }
    },
  },

  mounted() {
    document.addEventListener('keydown', this.onKeyDown)
  },

  beforeUnmount() {
    document.removeEventListener('keydown', this.onKeyDown)
  },

  methods: {
    onKeyDown(event) {
      if (!this.open) {
        return
      }

      if (event.key === 'Escape') {
        this.$emit('close')
      } else if (event.key === 'Tab') {
        this.trapFocus(event)
      } else if (this.navigable && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
        event.preventDefault()
        this.$emit('navigate', event.key === 'ArrowRight' ? 1 : -1)
      }
    },

    trapFocus(event) {
      const modal = this.$refs.modal
      if (!modal) return

      event.preventDefault()

      if (!this.cycleFocus) {
        modal.focus()
        return
      }

      const focusable = [modal, ...modal.querySelectorAll('[tabindex="0"]')]
      const currentIdx = focusable.indexOf(document.activeElement)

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
  },
}
</script>

<style scoped>
.preview-modal {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: auto;
  background-color: rgba(0, 0, 0, 0.85);
}

.preview-modal.centered {
  flex-direction: row;
  justify-content: center;
  overflow: hidden;
}
</style>
