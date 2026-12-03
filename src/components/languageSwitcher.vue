<template>
  <div class="language-switcher">
    <i class="fa-solid fa-globe icon" aria-hidden="true"></i>
    <select
      class="language-select touch-target"
      :aria-label="$t('header.language')"
      :value="currentLocale"
      @change="setLocale($event.target.value)"
    >
      <option v-for="language in languages" :key="language.code" :value="language.code">
        {{ language.label }}
      </option>
    </select>
  </div>
</template>

<script>
import { languages, setLocale } from '@/i18n'

export default {
  data() {
    return {
      languages,
    }
  },

  computed: {
    currentLocale() {
      return this.$i18n.locale
    },
  },

  methods: {
    setLocale,
  },
}
</script>

<style scoped>
.language-switcher {
  position: relative;
  display: flex;
  align-items: center;
}

.icon {
  position: absolute;
  left: 0.6rem;
  color: var(--color-accent);
  pointer-events: none;
}

.language-select {
  appearance: none;
  background-color: var(--color-surface-alt);
  border: 1px solid transparent;
  border-radius: var(--radius);
  color: var(--color-on-surface);
  cursor: pointer;
  font: inherit;
  padding: 0.3rem 0.6rem 0.3rem 2rem;
}

.language-select:hover {
  background-color: var(--color-surface-hover);
}
</style>
