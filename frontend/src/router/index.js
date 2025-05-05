import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      alias: '/home',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/route/:id',
      name: 'route-overview',
      component: () => import('../pages/RouteOverviewPage.vue'),
    },
    {
      path: '/import',
      name: 'import',
      component: () => import('../pages/ImportPage.vue'),
    },
  ],
})

export default router
