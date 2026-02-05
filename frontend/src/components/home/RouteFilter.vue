<script setup lang="ts">
import { type Ref, ref } from 'vue'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import RouteChoices, { type RouteChoice } from '@/lib/route-choices.ts'
import RangeSliderFilter from '@/components/home/RangeSliderFilter.vue'

interface DetailItem {
  key: string
  choices: RouteChoice[]
  model: Ref<[number, number]>
}

interface RouteItem {
  key: string
  ticks: { [key: number]: string }
  model: Ref<[number, number]>
}

interface ExclusionCriteria {
  key: string
  model: Ref<boolean>
}

// Filters are added to the route store, the filtering is done there.
const routeStore = useRouteStore()

const technicalLevel = ref<[number, number]>([1, 5])
const riskLevel = ref<[number, number]>([1, 5])
const details = ref<boolean>(false)

// Items for the expandable section, for fine-grained technical level filtering
const detailItems: DetailItem[] = [
  {
    key: 'irregularLevel',
    choices: RouteChoices.IrregularityLevels,
    model: ref<[number, number]>([1, 4]),
  },
  {
    key: 'instabilityLevel',
    choices: RouteChoices.InstabilityLevels,
    model: ref<[number, number]>([1, 4]),
  },
  {
    key: 'slipperinessLevel',
    choices: RouteChoices.SlipperinessLevels,
    model: ref<[number, number]>([1, 4]),
  },
  {
    key: 'obstacleHeightLevel',
    choices: RouteChoices.ObstacleHeights,
    model: ref<[number, number]>([1, 5]),
  },
  {
    key: 'longitudinalGradientLevel',
    choices: RouteChoices.LongitudinalGradientLevels,
    model: ref<[number, number]>([1, 5]),
  },
  {
    key: 'widthLevel',
    choices: RouteChoices.WidthSizes,
    model: ref<[number, number]>([1, 5]),
  },
]

// Items to filter based on the route specific properties, like distance and duration
const routeItems: RouteItem[] = [
  {
    key: 'heightGain',
    ticks: { 1: '<150m', 2: '150m', 3: '500m', 4: '800m', 5: '>1200m' },
    model: ref<[number, number]>([1, 5]),
  },
  {
    key: 'heightLoss',
    ticks: { 1: '<150m', 2: '150m', 3: '500m', 4: '800m', 5: '>1200m' },
    model: ref<[number, number]>([1, 5]),
  },
  {
    key: 'duration',
    ticks: { 1: '<1h', 2: '1h', 3: '2h', 4: '3h', 5: '>5h' },
    model: ref<[number, number]>([1, 5]),
  },
  {
    key: 'distance',
    ticks: { 1: '<3km', 2: '3km', 3: '6km', 4: '9km', 5: '>12km' },
    model: ref<[number, number]>([1, 5]),
  },
]

// Boolean values to exclude routes, if they have one of the features
const exclusionCriteria: ExclusionCriteria[] = [
  { key: 'hasLadders', model: ref<boolean>(false) },
  { key: 'hasBridges', model: ref<boolean>(false) },
  { key: 'hasStairs', model: ref<boolean>(false) },
  { key: 'isVertigo', model: ref<boolean>(false) },
]

function updateFilters(key: string, value: [number, number]): void {
  routeStore.addFilter(key, value)
}

function updateCriterialFilter(key: string, enabled: boolean): void {
  if (enabled) routeStore.addFilter(key)
  else routeStore.removeFilter(key)
}

function detailsToggled(): void {
  if (details.value) {
    detailItems.forEach((item) => routeStore.addFilter(item.key, item.model.value))
  } else {
    detailItems.forEach((item) => routeStore.removeFilter(item.key))
  }
}
</script>

<template>
  <v-card
    elevation="2"
    class="pa-3"
    width="400"
    style="overflow-y: auto"
    v-show="routeStore.filtersVisible"
  >
    <template #title>Filters</template>
    <RangeSliderFilter
      v-model="technicalLevel"
      translation-key="technicalLevel"
      :choices="RouteChoices.TechnicalLevels"
      show-labels
      filter-key="technicalLevel"
      @end="updateFilters"
    />
    <v-switch
      v-model="details"
      :label="$t(`home.filterTitles.technicalLevelDetails`)"
      hide-details
      color="primary"
      @update:model-value="detailsToggled"
    />
    <v-expand-transition>
      <div v-show="details">
        <RangeSliderFilter
          v-for="item in detailItems"
          v-model="item.model.value"
          :key="item.key"
          :translation-key="item.key"
          :choices="item.choices"
          :filter-key="item.key"
          show-labels
          @end="updateFilters"
        />
      </div>
    </v-expand-transition>
    <v-divider class="mb-2" />
    <RangeSliderFilter
      v-model="riskLevel"
      translation-key="riskLevel"
      :choices="RouteChoices.RiskLevels"
      show-labels
      filter-key="riskLevel"
      @end="updateFilters"
    />
    <v-divider class="mb-2" />
    <RangeSliderFilter
      v-for="item in routeItems"
      v-model="item.model.value"
      :key="item.key"
      :translation-key="item.key"
      :ticks="item.ticks"
      :filter-key="item.key"
      @end="updateFilters"
    />
    <v-divider class="mb-2" />
    <div>{{ $t(`home.filterTitles.exclusionCriteria`) }}</div>
    <v-checkbox
      v-for="criteria in exclusionCriteria"
      v-model="criteria.model.value"
      :key="criteria.key"
      :label="$t(`home.filterTitles.${criteria.key}`)"
      @update:model-value="updateCriterialFilter(criteria.key, criteria.model.value)"
    />
  </v-card>
</template>

<style scoped>
:deep(.v-card-item) {
  padding: 0 0 12px;
}
</style>
