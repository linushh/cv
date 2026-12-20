<template>
  <component :is="tag" class="action-button" :class="variant" v-bind="linkProps">
    <i v-if="icon" :class="icon" aria-hidden="true"></i>
    <slot></slot>
  </component>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  props: {
    href: { type: String, default: '' },
    to: { type: String, default: '' },
    icon: { type: String, default: '' },
    download: { type: Boolean, default: false },
    variant: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary'].includes(value),
    },
  },

  computed: {
    tag() {
      return this.to ? RouterLink : 'a'
    },

    linkProps() {
      return this.to
        ? { to: this.to }
        : { href: this.href, download: this.download ? '' : undefined }
    },
  },
}
</script>

<style scoped>
.action-button {
  align-items: center;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius);
  display: inline-flex;
  gap: var(--space-2);
  justify-content: center;
  min-height: var(--touch-target);
  padding: 0.6rem 1.4rem;
  text-decoration: none;
  transition:
    box-shadow var(--transition),
    transform var(--transition),
    background-color var(--transition);
}

.action-button.primary {
  background-color: var(--color-accent);
  color: var(--color-on-accent);
}

.action-button.secondary {
  background-color: transparent;
  color: var(--color-accent);
}

.action-button:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.action-button.primary:hover {
  background-color: var(--color-accent);
}

.action-button.secondary:hover {
  background-color: var(--color-accent-soft);
}
</style>
