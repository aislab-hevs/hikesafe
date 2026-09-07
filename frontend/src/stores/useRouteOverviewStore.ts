import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import { AxiosError } from 'axios'
import type { Pod, Rating, Route } from '@/types/api-types'
import useSnackbar from '@/composables/useSnackbar.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import { useImageStore } from '@/stores/useImageStore.ts'
import KeycloakService from '@/service/KeycloakService.ts'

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

  const rating = computed<number | undefined>(() => {
    if (!route.value?.ratings) return undefined
    return route.value.ratings.reduce((sum, r) => sum + r.rating, 0) / route.value.ratings.length
  })

  const router = useRouter()
  const { sendMessage, sendErrorMessage } = useSnackbar()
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

  /**
   * Get the index of the rating of the current user and route.
   * If no route is loaded, no user is logged in or if the user has not saved a rating for the
   * route, -1 is returned.
   * @returns {number} Index of the rating or -1
   */
  function getUserRatingIndex(): number {
    const userId: number | undefined = KeycloakService.user.value?.id
    if (!userId || !route.value) return -1
    return route.value.ratings?.findIndex((rating) => rating.userId == userId) ?? -1
  }

  /**
   * Get the rating of the current user and route.
   * If no route is loaded, no user is logged in or if the user has not saved a rating for the
   * route, null is returned.
   * @returns {Rating | null} User rating or null
   */
  function getUserRating(): Rating | null {
    const index: number = getUserRatingIndex()
    if (index === -1) return null
    return route.value!.ratings![index]!
  }

  /**
   * Saves a rating to the backend and updates the list of ratings.
   * Only one rating per user and route is possible, if the user has already written a rating, the
   * method `updateRating` should be used.
   * @param rating Rating from 1 to 5
   * @param comment Optional comment
   */
  async function addRating(rating: number, comment: string | null): Promise<void> {
    if (!route.value) return

    try {
      const userRating = await HikeSafeService.addRating(route.value.id, rating, comment || null)

      const updatedRatings = [...(route.value.ratings ?? [])]
      updatedRatings.push(userRating)
      route.value.ratings = updatedRatings

      sendMessage(t('routeOverview.rating.submitSuccess'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  /**
   * Updates the current user rating in the backend and the list of ratings.
   * If the user does not have a rating yet, the method `addRating` should be used.
   * @param rating Rating from 1 to 5
   * @param comment Optional comment
   */
  async function updateRating(rating: number, comment: string | null): Promise<void> {
    if (!route.value) return

    try {
      await HikeSafeService.updateRating(route.value.id, rating, comment || null)
      const index: number = getUserRatingIndex()

      route.value.ratings![index]!.rating = rating
      route.value.ratings![index]!.comment = comment

      sendMessage(t('routeOverview.rating.updateSuccess'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  /**
   * Deletes the current user rating in the backend and the list of ratings.
   */
  async function deleteRating(): Promise<void> {
    if (!route.value) return

    try {
      await HikeSafeService.deleteRating(route.value.id)
      const index: number = getUserRatingIndex()

      const updatedRatings = [...(route.value.ratings ?? [])]
      updatedRatings.splice(index, 1)
      route.value.ratings = updatedRatings.length ? updatedRatings : undefined

      sendMessage(t('routeOverview.rating.deleteSuccess'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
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
    rating,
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
    getUserRatingIndex,
    getUserRating,
    addRating,
    updateRating,
    deleteRating,
    $reset,
  }
})
