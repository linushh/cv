<template>
  <timeline class="bottom-margin">
    <timelineItem v-for="entry in experience" :key="entry.id">
      <card :image="entry.image" :title="$t(entry.titleKey)" :text="$t(entry.textKey)" />
    </timelineItem>
  </timeline>
</template>

<script>
import card from '@/components/card.vue'
import timeline from '@/components/timeline.vue'
import timelineItem from '@/components/timelineItem.vue'
import experience from '@/service/experience.js'

export default {
  components: {
    card,
    timeline,
    timelineItem,
  },

  data() {
    return {
      experience: experience.getExperience(),
    }
  },
}
</script>

<style scoped>
.bottom-margin {
  margin-bottom: 10rem;
}
</style>
