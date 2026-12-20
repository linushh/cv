<template>
  <div v-if="!activeProject" class="projects-grid">
    <projectTile
      v-for="project in projects"
      :key="project.id"
      :title="$t(project.titleKey)"
      :image-count="$t('projects.images', [project.images.length])"
      :cover="project.cover"
      :tags="project.tags"
      @open="activeProject = project"
    />
  </div>

  <gallery v-else :project="activeProject" @close="activeProject = null" />
</template>

<script>
import projectTile from '@/components/projectTile.vue'
import gallery from '@/components/gallery.vue'
import projects from '@/service/photoService/projects.js'

export default {
  components: {
    projectTile,
    gallery,
  },

  data() {
    return {
      projects,
      activeProject: null,
    }
  },
}
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--space-4);
  margin: var(--space-4);
  margin-left: var(--content-gutter);
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
    margin: var(--space-4);
  }
}
</style>
