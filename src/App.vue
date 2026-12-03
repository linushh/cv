<template>
  <h1 class="visually-hidden">{{ pageTitle }}</h1>

  <header class="top-controls">
    <languageSwitcher />
    <themeToggle />
  </header>

  <div class="body-size">
    <sidebar :socials="socials" :items="navItems" />

    <RouterView />
  </div>

  <scrollToTop />
</template>

<script>
import sidebar from '@/components/sidebar.vue'
import languageSwitcher from '@/components/languageSwitcher.vue'
import themeToggle from '@/components/themeToggle.vue'
import scrollToTop from '@/components/scrollToTop.vue'
import socials from '@/service/socials'
import nav from '@/service/nav'
import pageTitle from '@/service/pageTitle'
import { useThemeStore } from '@/stores/theme'

export default {
  components: {
    sidebar,
    languageSwitcher,
    themeToggle,
    scrollToTop,
  },

  data() {
    return {
      socials: socials.getSocials(),
      navItems: nav.getNavItems(),
    }
  },

  computed: {
    pageTitle() {
      return pageTitle.getPageTitle({
        navItems: this.navItems,
        path: this.$route.path,
        translate: this.$t,
        name: this.socials.name,
      })
    },
  },

  watch: {
    pageTitle: {
      immediate: true,
      handler(title) {
        document.title = title
      },
    },
  },

  created() {
    useThemeStore().init()
  },
}
</script>

<style scoped>
.top-controls {
  position: fixed;
  top: 10px;
  right: 10px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.body-size {
  min-height: calc(100vh - 93px);
}

@media (max-width: 768px) {
  .body-size {
    padding-top: 3.5rem;
  }
}
</style>
