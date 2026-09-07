<script lang="ts">
import { type RouteLevel } from '@/lib/route-choices.ts'
import { type Feature, type ValueFilterType } from '@/stores/useRouteStore.ts'

type FilterList = (RouteLevel | ValueFilterType | Feature)[]

export const technicalFilterDetails: RouteLevel[] = [
  'irregularLevel',
  'instabilityLevel',
  'slipperinessLevel',
  'obstacleHeightLevel',
  'longitudinalGradientLevel',
  'widthLevel',
]

export const physicalFilterDetails: ValueFilterType[] = [
  'heightGain',
  'heightLoss',
  'duration',
  'distance',
]

export const technicalFilters: FilterList = ['technicalLevel', ...technicalFilterDetails]
export const riskFilters: FilterList = ['riskLevel']
export const physicalFilters: FilterList = ['physicalLevel', ...physicalFilterDetails]
export const exclusionFilters: FilterList = ['hasLadders', 'hasBridges', 'hasStairs', 'isVertigo']
</script>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import FilterButton from '@/components/home/filters/elements/FilterButton.vue'
import RouteFeatureFilter from '@/components/home/filters/elements/RouteFeatureFilter.vue'
import RouteLevelFilter from '@/components/home/filters/elements/RouteLevelFilter.vue'
import RouteValueFilter from '@/components/home/filters/elements/RouteValueFilter.vue'

const routeStore = useRouteStore()
const { nameFilter } = storeToRefs(routeStore)
</script>

<template>
  <div class="d-flex align-center ga-3">
    <v-text-field
      v-model="nameFilter"
      class="w-25 flex-grow-0"
      name="route-search"
      variant="solo"
      :placeholder="$t('home.filters.searchRoutes')"
      hide-details
    />
    <FilterButton class="button" type="technical" :filters="technicalFilters">
      <RouteLevelFilter filter="technicalLevel" />
      <v-divider />
      <div class="sub-filter-container technical-filter-container">
        <RouteLevelFilter v-for="filter in technicalFilterDetails" :key="filter" :filter />
      </div>
    </FilterButton>
    <FilterButton class="button" type="risk" :filters="riskFilters">
      <RouteLevelFilter v-for="filter in riskFilters as RouteLevel[]" :key="filter" :filter />
    </FilterButton>
    <FilterButton class="button" type="physical" :filters="physicalFilters">
      <RouteLevelFilter filter="physicalLevel" />
      <v-divider />
      <div class="sub-filter-container physical-filter-container">
        <RouteValueFilter v-for="type in physicalFilterDetails" :key="type" :type />
      </div>
    </FilterButton>
    <FilterButton class="button" type="exclude" :filters="exclusionFilters">
      <div>
        <div>{{ $t('home.filterTitles.exclusionCriteria') }}</div>
        <RouteFeatureFilter
          v-for="feature in exclusionFilters as Feature[]"
          :key="feature"
          :feature
        />
      </div>
    </FilterButton>
    <v-btn
      v-if="routeStore.anyFilterActive"
      variant="text"
      size="small"
      @click="routeStore.clearFilter()"
    >
      {{ $t('home.filters.clearAll') }}
    </v-btn>
  </div>
</template>

<style scoped>
:deep(.button) {
  height: 40px;
  width: 160px;
}

.sub-filter-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}

.technical-filter-container {
  gap: 12px 64px;
}

.physical-filter-container {
  gap: 12px 0;
}
</style>
