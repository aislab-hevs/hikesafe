import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      alias: '/home',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/missions',
      name: 'missions',
      component: () => import('../views/HikingMissions.vue'),
    },
    {
      path: '/import',
      name: 'import',
      component: () => import('../views/ImportPage.vue'),
    },
  ],
})

export default router
