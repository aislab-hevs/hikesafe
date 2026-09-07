import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import type { SavedRoute } from '@/types/api-types'
import HikeSafeService from '@/service/HikeSafeService.ts'
import useSnackbar from '@/composables/useSnackbar.ts'

export const useSavedRouteStore = defineStore('savedRoutes', () => {
  const savedRoutes = ref<SavedRoute[]>([])

  const { t } = useI18n()
  const { sendMessage, sendErrorMessage } = useSnackbar()
  const router = useRouter()

  async function loadData(): Promise<void> {
    savedRoutes.value = await HikeSafeService.getSavedRoutes()
  }

  async function deleteRoute(id: number): Promise<void> {
    try {
      await HikeSafeService.deleteSavedRoute(id)
      const index: number = savedRoutes.value.findIndex(
        (route: SavedRoute) => route.route.id === id,
      )
      savedRoutes.value.splice(index, 1)
      sendMessage(t('savedRoutes.routeDeleted'))
    } catch {
      sendErrorMessage(t('savedRoutes.deleteRouteError'))
    }
  }

  function formatDate(dateString: string): string {
    const date = new Date(Date.parse(dateString))
    const formatedDate = date.toLocaleDateString('en-CH', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    })
    return formatedDate.replace('at', '-')
  }

  async function navigateToRoute(id: number): Promise<void> {
    await router.push(`/route/${id}`)
  }

  function $reset(): void {
    savedRoutes.value = []
  }

  return { savedRoutes, loadData, deleteRoute, formatDate, navigateToRoute, $reset }
})
