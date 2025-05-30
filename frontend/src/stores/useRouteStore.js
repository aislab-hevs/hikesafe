import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import HikeSafeService from '@/service/HikeSafeService.js'

// Reusable filters
const excludeFilter = (value) => !value
const rangeFilter = (value, min, max) => min <= value && value <= max
const formattedFilter = (value, formatter, min, max) =>
  rangeFilter(value, formatter(min), formatter(max))

// Value formatters used to convert a value to a filterable value
const heightFormatter = (level) => {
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

const durationFormatter = (level) => {
  if (level === 1) return 0
  if (level === 5) return Number.MAX_SAFE_INTEGER
  return (level - 1) * 60
}

const distanceFormatter = (level) => {
  if (level === 0) return 0
  if (level === 5) return Number.MAX_SAFE_INTEGER
  return (level - 1) * 3000
}

const levelFilters = [
  'technicalLevel',
  'riskLevel',
  'irregularLevel',
  'instabilityLevel',
  'slipperinessLevel',
  'obstacleHeightLevel',
  'longitudinalGradientLevel',
  'widthLevel',
]
const excludeFilters = ['hasLadders', 'hasBridges', 'hasStairs', 'isVertigo']

// Build all filters in a object, to access them later using a key
const allFilters = {
  ...Object.fromEntries(
    levelFilters.map((key) => [key, (range) => (value) => rangeFilter(value[key], ...range)]),
  ),
  heightGain: (range) => (value) => formattedFilter(value.heightGain, heightFormatter, ...range),
  heightLoss: (range) => (value) => formattedFilter(value.heightLoss, heightFormatter, ...range),
  duration: (range) => (value) => formattedFilter(value.duration, durationFormatter, ...range),
  distance: (range) => (value) => formattedFilter(value.distance, distanceFormatter, ...range),
  ...Object.fromEntries(
    excludeFilters.map((key) => [key, () => (value) => excludeFilter(value[key])]),
  ),
}

export const useRouteStore = defineStore('routes', () => {
  const routes = ref([])
  const filters = ref({})
  const filtersVisible = ref(false)

  function loadRoutes() {
    HikeSafeService.getAllRoutes().then((data) => (routes.value = data))
  }

  function addFilter(key, ...params) {
    filters.value[key] = allFilters[key](...params)
  }

  function removeFilter(key) {
    delete filters.value[key]
  }

  function clearFilter() {
    filters.value = {}
  }

  function toggleFilters() {
    filtersVisible.value = !filtersVisible.value
  }

  const filteredRoutes = computed(() => {
    if (!filtersVisible.value) return routes.value
    return Object.values(filters.value).reduce(
      (filtered, filter) => filtered.filter(filter),
      routes.value,
    )
  })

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
