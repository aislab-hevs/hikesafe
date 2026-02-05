import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Route } from '@/types/api-types'
import HikeSafeService from '@/service/HikeSafeService.ts'

type FilterFunction = (value: Route) => boolean
type LevelFunction = (range: [number, number]) => FilterFunction

// Reusable filters
function excludeFilter(value: any): boolean {
  return !value
}

function rangeFilter(value: number, min: number, max: number): boolean {
  return min <= value && value <= max
}

function formattedFilter(
  value: number,
  formatter: (value: number) => number,
  min: number,
  max: number,
): boolean {
  return rangeFilter(value, formatter(min), formatter(max))
}

// Value formatters used to convert a value to a filterable value
function heightFormatter(level: number): number {
  switch (level) {
    case 1:
      return 0
    case 2:
      return 150
    case 3:
      return 500
    case 4:
      return 800
    default:
      return Number.MAX_SAFE_INTEGER
  }
}

function durationFormatter(level: number): number {
  if (level === 1) return 0
  if (level === 5) return Number.MAX_SAFE_INTEGER
  return (level - 1) * 60
}

function distanceFormatter(level: number): number {
  if (level === 0) return 0
  if (level === 5) return Number.MAX_SAFE_INTEGER
  return (level - 1) * 3000
}

const levelFilterKeys = [
  'technicalLevel',
  'riskLevel',
  'irregularLevel',
  'instabilityLevel',
  'slipperinessLevel',
  'obstacleHeightLevel',
  'longitudinalGradientLevel',
  'widthLevel',
]
const featureFilterKeys = ['hasLadders', 'hasBridges', 'hasStairs', 'isVertigo']

// Build all filters in an object, to access them later using a key
const levelFilters: { [key: string]: LevelFunction } = {
  ...Object.fromEntries(
    levelFilterKeys.map((key: string) => {
      return [key, (range) => (value) => rangeFilter((value as any)[key], ...range)]
    }),
  ),
  heightGain: (range) => (value) => formattedFilter(value.heightGain, heightFormatter, ...range),
  heightLoss: (range) => (value) => formattedFilter(value.heightLoss, heightFormatter, ...range),
  duration: (range) => (value) => formattedFilter(value.duration, durationFormatter, ...range),
  distance: (range) => (value) => formattedFilter(value.distance, distanceFormatter, ...range),
}

const featureFilters: { [key: string]: FilterFunction } = Object.fromEntries(
  featureFilterKeys.map((key) => [key, (value: Route) => excludeFilter((value as any)[key])]),
)

export const useRouteStore = defineStore('routes', () => {
  const routes = ref<Route[]>([])
  const filters = ref<{ [key: string]: FilterFunction }>({})
  const filtersVisible = ref<boolean>(false)

  const filteredRoutes = computed<Route[]>(() => {
    if (!filtersVisible.value) return routes.value
    return Object.values(filters.value).reduce(
      (filtered, filter) => filtered.filter(filter),
      routes.value,
    )
  })

  async function loadRoutes(): Promise<void> {
    routes.value = await HikeSafeService.getAllRoutes()
  }

  function addFilter(key: string, params?: [number, number]): void {
    if (Object.prototype.hasOwnProperty.call(levelFilters, key) && params) {
      filters.value[key] = levelFilters[key]!(params)
    } else if (Object.prototype.hasOwnProperty.call(featureFilters, key)) {
      filters.value[key] = featureFilters[key]!
    }
  }

  function removeFilter(key: string): void {
    delete filters.value[key]
  }

  function clearFilter(): void {
    filters.value = {}
  }

  function toggleFilters(): void {
    filtersVisible.value = !filtersVisible.value
  }

  return {
    routes,
    filtersVisible,
    filteredRoutes,
    loadRoutes,
    addFilter,
    removeFilter,
    clearFilter,
    toggleFilters,
  }
})
