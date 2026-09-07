import { computed, ref, toRaw, watch } from 'vue'
import { defineStore } from 'pinia'
import type {
  Pod,
  PodQuery,
  PodQueryFilters,
  PodQueryLevelFilters,
  PodQueryResult,
} from '@/types/api-types'
import type { PodLevel } from '@/lib/pod/pod-choices.ts'
import type { BaseLevel } from '@/lib/route-choices.ts'
import type POD_STATUS from '@/lib/mission/pod-status.ts'
import type POD_TYPE from '@/lib/pod/pod-type.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'

export type AnyPodLevel = BaseLevel | PodLevel

export const levelLimits: { [key in AnyPodLevel]: number } = {
  technicalLevel: 5,
  riskLevel: 5,
  irregularLevel: 4,
  instabilityLevel: 4,
  slipperinessLevel: 4,
  obstacleHeightLevel: 5,
  longitudinalGradientLevel: 5,
  longitudinalGradientDangerLevel: 5,
  widthLevel: 5,
  downstreamSlopeGradient: 5,
  downstreamSlopeLength: 6,
}

function buildDefaultFilters(): PodQueryFilters {
  return { users: [], levels: {} }
}

function buildDefaultQuery(): PodQuery {
  return { page: 1, itemsPerPage: 10, filters: buildDefaultFilters() }
}

export const usePodListStore = defineStore('pods', () => {
  const loading = ref<boolean>(false)
  const allPods = ref<{ [key: number]: Pod[] }>({})
  const query = ref<PodQuery>(buildDefaultQuery())
  const total = ref<number>(0)

  const pods = computed<Pod[]>(() => allPods.value[query.value.page] ?? [])
  const activeFilters = computed<number>(() => {
    let total = 0

    if (query.value.filters) {
      if (query.value.filters.users.length) total += 1
      if (query.value.filters.status?.length) total += 1
      if (query.value.filters.types?.length) total += 1
      total += Object.keys(query.value.filters.levels).length
    }

    return total
  })

  watch(query, async (newQuery, oldQuery) => {
    if (
      newQuery.itemsPerPage != oldQuery?.itemsPerPage ||
      orderByChanged(newQuery, oldQuery) ||
      filtersChanged(newQuery, oldQuery)
    ) {
      allPods.value = {}
    }
    if (!allPods.value[newQuery.page]) await loadPods()
  })

  /**
   * Loads pods with the current query for the current page.
   * Pods are cached by page in the allPods ref.
   */
  async function loadPods(): Promise<void> {
    try {
      loading.value = true
      const result: PodQueryResult = await HikeSafeService.getAllPods(query.value)
      allPods.value[query.value.page] = result.items
      total.value = result.total
    } finally {
      loading.value = false
    }
  }

  /**
   * Applies the user filter to the query object.
   * @param users Users to be filtered for
   */
  function applyUserFilter(users: number[]): void {
    const sortedUsers: number[] = [...users].sort()
    const newQuery = buildNewQuery()

    newQuery.filters!.users = [...sortedUsers]
    query.value = newQuery
  }

  /**
   * Applies one level filter to the query object.
   * If the default levels are selected, the filter is removed
   * @param name Level name
   * @param level Level range
   */
  function applyLevelFilter(name: AnyPodLevel, level: [number, number]): void {
    const newQuery = buildNewQuery()

    if (level[0] === 1 && level[1] === levelLimits[name]) delete newQuery.filters!.levels[name]
    else newQuery.filters!.levels[name] = level

    query.value = newQuery
  }

  /**
   * Applies the status filter to the query object.
   * If an empty array is passed, the filter gets removed.
   * @param status Statuses to be filtered for
   */
  function applyStatusFilter(status: POD_STATUS[]): void {
    const newQuery = buildNewQuery()

    if (status.length) newQuery.filters!.status = [...status]
    else delete newQuery.filters!.status

    query.value = newQuery
  }

  /**
   * Applies the type filter to the query object.
   * If an empty array is passed, the filter gets removed.
   * @param types Types to be filtered for
   */
  function applyTypeFilter(types: POD_TYPE[]): void {
    const newQuery = buildNewQuery()

    if (types.length) newQuery.filters!.types = [...types]
    else delete newQuery.filters!.types

    query.value = newQuery
  }

  /**
   * Updates one pod in the cached pod list of the current page.
   * This is used, when users change a property of a pod.
   * > Note: The filtering is not reapplied.
   * @param updatedPod The updated pod
   */
  function onPodUpdated(updatedPod: Pod): void {
    const index: number | undefined = allPods.value[query.value.page]?.findIndex(
      (pod: Pod) => pod.id == updatedPod.id,
    )

    if (index === undefined || index === -1) return
    allPods.value[query.value.page]![index] = updatedPod
  }

  /**
   * Checks if the orderBy property was updated.
   * @param newQuery Updated query object
   * @param oldQuery Old query object (can be undefined for the first run)
   * @return true if one was updated, otherwise false
   */
  function orderByChanged(newQuery: PodQuery, oldQuery: PodQuery | undefined): boolean {
    if (oldQuery === undefined) return true
    if (newQuery.orderBy?.key != oldQuery.orderBy?.key) return true
    return newQuery.orderBy?.order != oldQuery.orderBy?.order
  }

  /**
   * Checks if any of the filters was updated.
   * @param newQuery Updated query object
   * @param oldQuery Old query object (can be undefined for the first run)
   * @return true if one was updated, otherwise false
   */
  function filtersChanged(newQuery: PodQuery, oldQuery: PodQuery | undefined): boolean {
    if (oldQuery === undefined) return true
    if (userFilterChanged(newQuery.filters?.users, oldQuery.filters?.users)) return true
    if (levelFiltersChanged(newQuery.filters?.levels, oldQuery.filters?.levels)) return true
    if (statusFilterChanged(newQuery.filters?.status, oldQuery.filters?.status)) return true
    return typeFilterChanged(newQuery.filters?.types, oldQuery.filters?.types)
  }

  /**
   * Checks if the user filter was updated.
   * @param newUsers Updated users array
   * @param oldUsers Old users array
   * @return true if one was updated, otherwise false
   */
  function userFilterChanged(
    newUsers: number[] | undefined,
    oldUsers: number[] | undefined,
  ): boolean {
    if (newUsers === oldUsers) return false
    if (!newUsers || !oldUsers) return true
    if (newUsers.length !== oldUsers.length) return true
    return newUsers.some((user, index) => user !== oldUsers[index])
  }

  /**
   * Checks if any of the level filters was updated.
   * @param newLevels Updated level filters
   * @param oldLevels Old level filters
   * @return true if one was updated, otherwise false
   */
  function levelFiltersChanged(
    newLevels: PodQueryLevelFilters | undefined,
    oldLevels: PodQueryLevelFilters | undefined,
  ): boolean {
    if (newLevels === oldLevels) return false
    if (!newLevels || !oldLevels) return true
    if (Object.keys(newLevels).length !== Object.keys(oldLevels).length) return true

    const newSortedKeys = Object.keys(newLevels).sort() as AnyPodLevel[]
    const oldSortedKeys = Object.keys(oldLevels).sort() as AnyPodLevel[]

    for (let index = 0; index < newSortedKeys.length; index++) {
      const newKey: AnyPodLevel = newSortedKeys[index]!
      const oldKey: AnyPodLevel = oldSortedKeys[index]!
      if (newKey !== oldKey) return true

      const newValue: [number, number] = newLevels[newKey]!
      const oldValue: [number, number] = oldLevels[oldKey]!
      if (newValue[0] !== oldValue[0] || newValue[1] !== oldValue[1]) return true
    }

    return false
  }

  /**
   * Checks if the status filter was updated.
   * @param newStatus Updated status array
   * @param oldStatus Old status array
   * @return true if one was updated, otherwise false
   */
  function statusFilterChanged(
    newStatus: POD_STATUS[] | undefined,
    oldStatus: POD_STATUS[] | undefined,
  ): boolean {
    if (newStatus === oldStatus) return false
    if (!newStatus || !oldStatus) return true
    if (newStatus.length !== oldStatus.length) return true

    const newSorted: POD_STATUS[] = newStatus.sort()
    const oldSorted: POD_STATUS[] = oldStatus.sort()

    for (let index = 0; index < newSorted.length; index++) {
      if (newSorted[index] !== oldSorted[index]) return true
    }

    return false
  }

  /**
   * Checks if the types filter was updated
   * @param newTypes Updated types array
   * @param oldTypes Old types array
   * @return true if one was updated, otherwise false
   */
  function typeFilterChanged(
    newTypes: POD_TYPE[] | undefined,
    oldTypes: POD_TYPE[] | undefined,
  ): boolean {
    if (newTypes === oldTypes) return false
    if (!newTypes || !oldTypes) return true
    if (newTypes.length !== oldTypes.length) return true

    const newSorted: POD_TYPE[] = newTypes.sort()
    const oldSorted: POD_TYPE[] = oldTypes.sort()

    for (let index = 0; index < newSorted.length; index++) {
      if (newSorted[index] !== oldSorted[index]) return true
    }

    return false
  }

  /**
   * Builds a query object based on the current one.
   * If the filters object is missing, a default filter object is added.
   * @return New pod query object
   */
  function buildNewQuery(): PodQuery {
    const newQuery = structuredClone(toRaw(query.value))
    if (!newQuery.filters) newQuery.filters = buildDefaultFilters()
    return newQuery
  }

  function $reset(): void {
    loading.value = false
    allPods.value = {}
    query.value = buildDefaultQuery()
    total.value = 0
  }

  return {
    pods,
    activeFilters,
    loading,
    query,
    total,
    allPods,
    applyUserFilter,
    applyLevelFilter,
    applyStatusFilter,
    applyTypeFilter,
    onPodUpdated,
    $reset,
  }
})
