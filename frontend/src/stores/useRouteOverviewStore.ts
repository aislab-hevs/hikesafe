import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import { AxiosError } from 'axios'
import type { Pod, Route } from '@/types/api-types'
import useSnackbar from '@/composables/useSnackbar.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import { useImageStore } from '@/stores/useImageStore.ts'

export const useRouteOverviewStore = defineStore('routeOverview', () => {
  const loading = ref<boolean>(true)
  const isIdInvalid = ref<boolean>(false)

  const route = ref<Route | null>(null)
  const selectedPod = ref<Pod | null>(null)

  const technicalLevelFilter = ref<[number, number]>([1, 5])
  const riskLevelFilter = ref<[number, number]>([1, 5])

  const images = ref<{ src: string; podId: number }[]>([])
  const currentImage = ref<number>(0)

  const filteredPods = computed<Pod[]>(() => {
    return (
      route.value?.pods
        ?.filter(
          (pod) =>
            pod.technicalLevel >= technicalLevelFilter.value[0] &&
            pod.technicalLevel <= technicalLevelFilter.value[1],
        )
        .filter(
          (pod) =>
            pod.riskLevel >= riskLevelFilter.value[0] && pod.riskLevel <= riskLevelFilter.value[1],
        ) ?? []
    )
  })

  const router = useRouter()
  const { sendErrorMessage } = useSnackbar()
  const { t } = useI18n()
  const imageStore = useImageStore()

  /**
   * Loads the current route based on the route parameter "id"
   * If the id does not exist, isIdInvalid is set to true
   * @returns {Promise<void>}
   */
  async function loadRoute(): Promise<void> {
    const vueRoute = useRoute()
    const { id } = vueRoute.params

    try {
      if (!id || typeof id !== 'string') {
        isIdInvalid.value = true
        return
      }

      const routeId: number = Number.parseInt(id as string, 10)
      if (isNaN(routeId)) {
        isIdInvalid.value = true
        return
      }

      try {
        route.value = await HikeSafeService.getRoute(routeId, true)
        findMostDangerousPods(route.value?.pods ?? [])
      } catch (error) {
        if (error instanceof AxiosError) isIdInvalid.value = error.status === 404
        sendErrorMessage(t('general.somethingWentWrong'))
      } finally {
        loading.value = false
      }
    } catch {
      isIdInvalid.value = true
    }
  }

  /**
   * Saves the route in the users saved routes list
   * @returns {Promise<void>}
   */
  async function saveRoute(): Promise<void> {
    try {
      await HikeSafeService.saveRoute(route.value!.id)
      await router.push('/saved-routes')
    } catch {
      sendErrorMessage(t('routeOverview.errorWhileSavingRoute'))
    }
  }

  /**
   * Sets the next pod in the list as the selectedPod.
   * If the last pod is currently selected, it jumps back to the first one.
   */
  function nextPod(): void {
    let newIndex: number = 0
    if (selectedPod.value) {
      const index = findPodIndex(selectedPod.value.id)
      newIndex = index === filteredPods.value.length - 1 ? 0 : index + 1
    }
    selectedPod.value = filteredPods.value[newIndex] ?? null
  }

  /**
   * Sets the previous pod in the list as the selectedPod.
   * If the first pod is currently selected, it jumps to the last one.
   */
  function previousPod(): void {
    let newIndex: number = filteredPods.value.length - 1
    if (selectedPod.value) {
      const index = findPodIndex(selectedPod.value.id)
      newIndex = index === 0 ? filteredPods.value.length - 1 : index - 1
    }
    selectedPod.value = filteredPods.value[newIndex] ?? null
  }

  /**
   * Finds the top five most dangerous pods and assigns their images to the "images" list
   * @param pods {Pod[]} List of all pods
   */
  function findMostDangerousPods(pods: Pod[]): void {
    const ratedPods: { [key: string]: Pod } = {}
    let count = 1

    // Calculate a danger score for each pod
    // The score is a composition of the technical and risk level
    pods.forEach((pod: Pod) => {
      if (!pod.images.length) return

      const { technicalLevel, riskLevel } = pod
      let dangerScore

      if (technicalLevel > riskLevel) dangerScore = `${technicalLevel}${riskLevel}`
      else dangerScore = `${riskLevel}${technicalLevel}`

      if (count < 10) dangerScore += `0${count}`
      else dangerScore += String(count)

      ratedPods[dangerScore] = pod
      count++
    })

    // Get the five most dangerous pods
    const mostDangerous: string[] = Object.keys(ratedPods).sort().reverse().slice(0, 5)
    const selectedPods: Pod[] = mostDangerous.map((score: string) => ratedPods[score]!)

    // Get the first image of each of the most dangerous pods
    const promises = selectedPods.map(async (pod) => ({
      src: await imageStore.getImage(pod.images[0]!),
      podId: pod.id,
    }))
    Promise.all(promises).then((data) => images.value.push(...data))
  }

  /**
   * Find the index of a pod in the filteredPods list based on the pod id
   * @param id {number} Pod id
   * @returns {number} Index of the pod or -1 if not found
   */
  function findPodIndex(id: number): number {
    return filteredPods.value.findIndex((pod: Pod) => pod.id === id) ?? -1
  }

  /**
   * Set the selectedPod to the provided value
   * @param pod New pod
   */
  function setSelectedPod(pod: Pod): void {
    selectedPod.value = pod
  }

  /**
   * Set the selectedPod to a pod of the list in route.value.pods based on the provided pod id
   * @param id {number} Pod id
   */
  function setSelectedPodById(id: number): Pod | null {
    const pod: Pod | null = route.value?.pods?.find((pod: Pod) => pod.id === id) ?? null
    if (pod) setSelectedPod(pod)
    return pod
  }

  function $reset(): void {
    loading.value = true
    isIdInvalid.value = false

    route.value = null
    selectedPod.value = null

    images.value = []
    currentImage.value = 0

    technicalLevelFilter.value = [1, 5]
    riskLevelFilter.value = [1, 5]
  }

  return {
    loading,
    isIdInvalid,
    route,
    selectedPod,
    filteredPods,
    images,
    currentImage,
    technicalLevelFilter,
    riskLevelFilter,
    loadRoute,
    saveRoute,
    nextPod,
    previousPod,
    setSelectedPod,
    setSelectedPodById,
    $reset,
  }
})
