import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'

// Use dynamic imports for all pages except for the HomePage to improve chunking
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
      component: () => import('@/pages/RouteOverviewPage.vue'),
    },
    {
      path: '/import',
      name: 'import',
      component: () => import('@/pages/ImportPage.vue'),
    },
    {
      path: '/saved-routes',
      name: 'saved-routes',
      component: () => import('@/pages/SavedRoutesPage.vue'),
    },
    {
      path: '/missions',
      name: 'mission-list',
      component: () => import('@/pages/MissionListPage.vue'),
    },
    {
      path: '/missions/new',
      name: 'create-mission',
      component: () => import('@/pages/MissionPage.vue'),
    },
  ],
})

export default router
