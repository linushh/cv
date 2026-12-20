<template>
  <div>
    <goodToKnow
      :title="$t('goodToKnow.title')"
      :text="$t('goodToKnow.text')"
      :technologies-title="$t('goodToKnow.technologiesTitle')"
      :technologies="technologies"
      :practices-title="$t('goodToKnow.practicesTitle')"
      :practices="practices"
    />

    <timeline class="bottom-margin">
      <timelineItem v-for="entry in experience" :key="entry.id">
        <card
          :image="entry.image"
          :title="$t(entry.titleKey)"
          :text="$t(entry.textKey)"
          title-highlight
        />
      </timelineItem>
    </timeline>
  </div>
</template>

<script>
import card from '@/components/card.vue'
import goodToKnow from '@/components/goodToKnow.vue'
import timeline from '@/components/timeline.vue'
import timelineItem from '@/components/timelineItem.vue'
import experience from '@/service/experience.js'
import experienceImages from '@/service/experienceImages.js'
import goodToKnowData from '@/service/goodToKnow.js'

export default {
  components: {
    card,
    goodToKnow,
    timeline,
    timelineItem,
  },

  data() {
    const images = experienceImages.getExperienceImages()

    return {
      experience: experience.getExperience().map((entry) => ({
        ...entry,
        image: images[entry.id],
      })),
      technologies: goodToKnowData.getTechnologies(),
      practices: goodToKnowData.getPractices(),
    }
  },
}
</script>

<style scoped>
.bottom-margin {
  margin-bottom: 10rem;
}
</style>
