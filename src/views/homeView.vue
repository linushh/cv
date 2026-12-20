<template>
  <div class="background-color">
    <section class="hero">
      <lazyImage :src="image" :alt="socials.name" width="160" height="160" class="avatar" />
      <h2 class="hero-name">{{ socials.name }}</h2>
      <p class="hero-role">{{ $t('home.role') }}</p>

      <div class="hero-actions">
        <action-button :href="resumePath" icon="fa-solid fa-download" download>
          {{ $t('home.downloadCv') }}
        </action-button>
        <action-button to="/projects" variant="secondary" icon="fa-solid fa-folder-open">
          {{ $t('home.viewProjects') }}
        </action-button>
      </div>
    </section>

    <div class="home-layout">
      <card :text="$t('home.about')" :title="$t('home.aboutTitle')" title-highlight />
    </div>
  </div>
</template>

<script>
import profile from '@/assets/profile.jpg'
import socials from '@/service/socials.js'
import resume from '@/service/resume.js'
import card from '@/components/card.vue'
import actionButton from '@/components/actionButton.vue'
import lazyImage from '@/components/lazyImage.vue'

export default {
  components: {
    card,
    actionButton,
    lazyImage,
  },

  data() {
    return {
      image: profile,
      socials: socials.getSocials(),
    }
  },

  computed: {
    resumePath() {
      return resume.getResume(this.$i18n.locale)
    },
  },
}
</script>

<style scoped>
.background-color {
  background-color: var(--color-background);
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-5) var(--space-3) var(--space-4);
  text-align: center;
}

.avatar {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: var(--shadow-card);
}

.hero-name {
  color: var(--hl-hero-name);
  font-size: var(--font-size-hero);
  line-height: 1.15;
}

.hero-role {
  color: var(--hl-hero-role);
  font-size: var(--font-size-lg);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  justify-content: center;
  margin-top: var(--space-3);
}

.home-layout {
  display: flex;
  justify-content: center;
  padding: var(--space-3);
  margin: 0 auto var(--space-5);
  max-width: 960px;
}
</style>
