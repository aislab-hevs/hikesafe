import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useI18n } from 'vue-i18n'
import type { Route } from '@/types/api-types'
import type { RouteLevel } from '@/lib/route-choices.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import useSnackbar from '@/composables/useSnackbar.ts'

export type ValueFilterType = 'heightGain' | 'heightLoss' | 'duration' | 'distance'
export type Feature = 'hasLadders' | 'hasBridges' | 'hasStairs' | 'isVertigo'

type LevelFilter = number[]

interface RouteFilters {
  technicalLevel?: LevelFilter
  riskLevel?: LevelFilter
  physicalLevel?: LevelFilter
  irregularLevel?: LevelFilter
  instabilityLevel?: LevelFilter
  slipperinessLevel?: LevelFilter
  obstacleHeightLevel?: LevelFilter
  longitudinalGradientLevel?: LevelFilter
  widthLevel?: LevelFilter
  type?: LevelFilter

  heightGain?: number
  heightLoss?: number
  duration?: number
  distance?: number

  hasLadders?: boolean
  hasBridges?: boolean
  hasStairs?: boolean
  isVertigo?: boolean
}

const levelKeys: RouteLevel[] = [
  'technicalLevel',
  'riskLevel',
  'physicalLevel',
  'irregularLevel',
  'instabilityLevel',
  'slipperinessLevel',
  'obstacleHeightLevel',
  'longitudinalGradientLevel',
  'widthLevel',
  'type',
]

const valueFilterKeys: ValueFilterType[] = ['heightGain', 'heightLoss', 'duration', 'distance']
const featureKeys: Feature[] = ['hasLadders', 'hasBridges', 'hasStairs', 'isVertigo']

export const useRouteStore = defineStore('routes', () => {
  const routes = ref<Route[]>([])
  const loading = ref<boolean>(true)

  const selectedRoute = ref<Route | null>(null)

  const nameFilter = ref<string>('')
  const filters = ref<RouteFilters>({})

  const { t } = useI18n()
  const { sendErrorMessage } = useSnackbar()

  const filteredRoutes = computed<Route[]>(() => {
    const routeFilters = filters.value
    const name = normalizeString(nameFilter.value)

    return routes.value.filter((route: Route) => {
      if (!normalizeString(route.name).includes(name)) return false

      // Level filters: route must have one of the selected levels
      for (const level of levelKeys) {
        const selected = routeFilters[level]
        if (!selected?.length) continue
        if (!selected.includes(route[level])) return false
      }

      // Number filters: route value must be less than or equal to the filter value
      for (const key of valueFilterKeys) {
        const max = routeFilters[key]
        if (max !== undefined && route[key] > max) return false
      }

      // Boolean filters: exclusion, so routes with the feature are removed
      for (const key of featureKeys) {
        if (routeFilters[key] && route[key]) return false
      }

      return true
    })
  })

  const anyFilterActive = computed<boolean>(
    () => Object.keys(filters.value).length > 0 || !!nameFilter.value,
  )

  watch(filteredRoutes, () => {
    const current = selectedRoute.value
    if (current && !filteredRoutes.value.some((route: Route) => route.id === current.id)) {
      selectedRoute.value = null
    }
  })

  /**
   * Loads all routes (low detail version).
   */
  async function loadRoutes(): Promise<void> {
    try {
      loading.value = true
      routes.value = await HikeSafeService.getAllRoutes()
    } catch {
      sendErrorMessage(t('home.errorLoadingRoutes'))
    } finally {
      loading.value = false
    }
  }

  /**
   * Adds a level filter.
   * If you filter for levels [1, 3]. All levels which are not 1 OR 3 will get filtered out.
   * @param {RouteLevel} level Route level filter type
   * @param {number[]} values List of levels that should stay included
   */
  function addLevelFilter(level: RouteLevel, values: number[]): void {
    filters.value[level] = [...values]
  }

  /**
   * Adds a value filter.
   * Value filters filter out all routes that have values higher than the provided value.
   * Routes with a value that is equal or lower stay included.
   * @param {ValueFilterType} type Route value filter type
   * @param {number} value Value for the filter
   */
  function addValueFilter(type: ValueFilterType, value: number): void {
    filters.value[type] = value
  }

  /**
   * Adds a feature filter.
   * Feature filters filter out all values that include the feature.
   * If you add a feature filter for "ladders", all routes that have the ladders feature will be
   * filtered out.
   * @param {Feature} feature Route feature
   */
  function addFeatureFilter(feature: Feature): void {
    filters.value[feature] = true
  }

  /**
   * Removes any applied filter from {@link addLevelFilter}, {@link addValueFilter} or {@link addFeatureFilter}.
   * @param {RouteLevel | ValueFilterType | Feature} filter Filter to be removed
   */
  function removeFilter(filter: RouteLevel | ValueFilterType | Feature): void {
    delete filters.value[filter]
  }

  /**
   * Removes all currently active filters.
   */
  function clearFilter(): void {
    filters.value = {}
    nameFilter.value = ''
  }

  /**
   * Sets the provided route as the currently {@link selectedRoute}.
   * @param {Route} route Route
   */
  function setSelectedRoute(route: Route | null): void {
    selectedRoute.value = route
  }

  /**
   * Normalises a string by removing all spaces and underscores.
   * @param {string} value String to be normalised
   * @returns {string} Normalized string
   */
  function normalizeString(value: string): string {
    return value.replaceAll(' ', '').replaceAll('_', '').toLowerCase()
  }

  return {
    routes,
    loading,
    selectedRoute,
    filters,
    nameFilter,
    filteredRoutes,
    anyFilterActive,
    loadRoutes,
    addLevelFilter,
    addValueFilter,
    addFeatureFilter,
    removeFilter,
    clearFilter,
    setSelectedRoute,
  }
})
