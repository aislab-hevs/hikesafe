<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Route } from '@/types/api-types'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import RouteCard from '@/components/route/card/RouteCard.vue'
import RouteCardLoader from '@/components/route/card/RouteCardLoader.vue'

type SortType = 'topRated' | 'mostReviewed' | 'shortest' | 'name'
type Comparators = Record<SortType, (a: Route, b: Route) => number>

const routeStore = useRouteStore()
const sort = ref<SortType>('topRated')

const comparators: Comparators = {
  topRated: (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || b.numberOfRatings - a.numberOfRatings,
  mostReviewed: (a, b) => b.numberOfRatings - a.numberOfRatings,
  shortest: (a, b) => a.distance - b.distance,
  name: (a, b) => a.name.localeCompare(b.name),
}

const sortedRoutes = computed<Route[]>(() =>
  [...routeStore.filteredRoutes].sort(comparators[sort.value]),
)

const sortChips: SortType[] = ['topRated', 'mostReviewed', 'shortest', 'name']
</script>

<template>
  <v-card class="list-card d-flex flex-column">
    <div class="px-3 py-1 d-flex align-center ga-3">
      <div class="text-disabled text-body-medium">{{ $t('home.sort.sort') }}</div>
      <v-chip-group v-model="sort" color="primary" variant="tonal" mandatory>
        <v-chip v-for="chip in sortChips" :key="chip" :value="chip" size="small" variant="tonal">
          {{ $t(`home.sort.${chip}`) }}
        </v-chip>
      </v-chip-group>
    </div>
    <v-divider />
    <div class="pa-3 d-flex flex-column ga-3 overflow-y-auto flex-grow-1">
      <template v-if="routeStore.loading">
        <RouteCardLoader v-for="index in 5" :key="index" />
      </template>
      <template v-else-if="sortedRoutes.length == 0">
        <div class="d-flex justify-center align-center flex-grow-1 text-disabled">
          {{ $t('home.filters.routesMatch', 0) }}
        </div>
      </template>
      <template v-else>
        <RouteCard
          v-for="route in sortedRoutes"
          :key="route.id"
          :route
          :selected="routeStore.selectedRoute?.id === route.id"
          @click="routeStore.setSelectedRoute(route)"
        />
      </template>
    </div>
  </v-card>
</template>

<style scoped></style>
