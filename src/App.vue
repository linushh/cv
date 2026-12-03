<template>
  <h1 class="visually-hidden">{{ pageTitle }}</h1>

  <header class="top-controls">
    <languageSwitcher />
    <themeToggle />
  </header>

  <div class="body-size">
    <sidebar :socials="socialLinks" :items="navItems" />

    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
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
      socialLinks: socials.getSocialLinks(),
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
  top: 0;
  right: 0;
  left: var(--sidebar-width);
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-2);
  height: var(--topbar-height);
  padding: 0 var(--space-3);
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}

.body-size {
  min-height: calc(100vh - 93px);
  padding-top: var(--topbar-height);
}

@media (max-width: 768px) {
  .top-controls {
    left: 0;
    z-index: 3;
    padding: 0 10px;
  }
}
</style>
