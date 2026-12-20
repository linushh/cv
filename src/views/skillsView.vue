<template>
  <div class="background-color">
    <tagList :tags="skills.map((skill) => skill.title)" class="skill-tags" colorful />

    <cardGrid :columns="2">
      <card
        v-for="skill in skills"
        :key="skill.id"
        :image="skill.image"
        :title="skill.title"
        :text="$t(skill.textKey)"
        image-variant="logo"
        title-highlight
      />
    </cardGrid>
  </div>
</template>

<script>
import card from '@/components/card.vue'
import cardGrid from '@/components/cardGrid.vue'
import tagList from '@/components/tagList.vue'
import skills from '@/service/skills.js'

export default {
  components: {
    card,
    cardGrid,
    tagList,
  },

  data() {
    return {
      skills: skills.getSkills(),
    }
  },
}
</script>

<style scoped>
.background-color {
  background-color: var(--color-background);
}

.skill-tags {
  justify-content: center;
  margin: var(--space-5) auto 0;
  max-width: 960px;
  padding: 0 var(--space-3);
}
</style>
