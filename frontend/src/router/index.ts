import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalizedGeneric,
  type Router,
} from 'vue-router'
import ROLE from '@/lib/role.ts'
import KeycloakService from '@/service/KeycloakService.ts'

// Use dynamic imports for all pages to improve chunking
const router: Router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      alias: '/home',
      name: 'home',
      component: () => import('@/pages/HomePage.vue'),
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
      meta: { requiresAdmin: true },
    },
    {
      path: '/saved-routes',
      name: 'saved-routes',
      component: () => import('@/pages/SavedRoutesPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/missions',
      name: 'mission-list',
      component: () => import('@/pages/MissionListPage.vue'),
      meta: { requiresAdmin: true },
    },
    {
      path: '/missions/:id',
      name: 'create-mission',
      component: () => import('@/pages/MissionPage.vue'),
      meta: { requiresAdmin: true },
    },
    {
      path: '/pods',
      name: 'pod-list',
      component: () => import('@/pages/PodListPage.vue'),
      meta: { requiresAdmin: true },
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('@/pages/UserPage.vue'),
      meta: { requiresAdmin: true },
    },
  ],
})

router.beforeEach(async (to: RouteLocationNormalizedGeneric) => {
  if (Object.keys(to.meta).length == 0) return

  await KeycloakService.waitUntilReady()

  if (to.meta.requiresAuth && !KeycloakService.isLoggedIn.value) return '/home'
  if (to.meta.requiresAdmin && KeycloakService.user.value?.role != ROLE.ADMIN) return '/home'
  return
})

export default router
