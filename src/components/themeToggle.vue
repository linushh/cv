<template>
  <button
    class="theme-toggle touch-target surface-button"
    :title="$t('header.switchTheme')"
    :aria-label="$t('header.switchTheme')"
    @click="themeStore.toggle()"
  >
    <i class="fa-solid" :class="themeStore.theme === 'dark' ? 'fa-sun' : 'fa-moon'" />
  </button>
</template>

<script>
import { useThemeStore } from '@/stores/theme'

export default {
  data() {
    return {
      themeStore: useThemeStore(),
    }
  },
}
</script>

<style scoped>
.theme-toggle {
  font-size: 1rem;
  padding: 0.3rem 0.55rem;
  cursor: pointer;
}

.theme-toggle .fa-sun {
  color: var(--hl-sun);
}

.theme-toggle .fa-moon {
  color: var(--hl-moon);
}
</style>
