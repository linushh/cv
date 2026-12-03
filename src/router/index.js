import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'homeView',
      component: () => import('../views/homeView.vue'),
    },

    {
      path: '/skills',
      name: 'skillsView',
      component: () => import('../views/skillsView.vue'),
    },

    {
      path: '/projects',
      name: 'projectsView',
      component: () => import('../views/projectsView.vue'),
    },

    {
      path: '/experience',
      name: 'experienceView',
      component: () => import('../views/experienceView.vue'),
    },

    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
