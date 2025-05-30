<script setup>
import { ref } from 'vue'
import RouteChoices from '@/components/import/route-choices.js'
import RangeSliderFilter from '@/components/home/RangeSliderFilter.vue'
import { useRouteStore } from '@/stores/useRouteStore.js'

// Filters are added to the route store, the filtering is done there.
const routeStore = useRouteStore()

const technicalLevel = ref([1, 5])
const riskLevel = ref([1, 5])
const details = ref(false)

// Items for the expandable section, for fine-grained technical level filtering
const detailItems = [
  {
    key: 'irregularLevel',
    title: '1.1 Path irregularity',
    choices: RouteChoices.IrregularityLevels,
    model: ref([1, 4]),
  },
  {
    key: 'instabilityLevel',
    title: '1.2 Path instability',
    choices: RouteChoices.InstabilityLevels,
    model: ref([1, 4]),
  },
  {
    key: 'slipperinessLevel',
    title: '1.3 Surface Slipperiness',
    choices: RouteChoices.SlipperinessLevels,
    model: ref([1, 4]),
  },
  {
    key: 'obstacleHeightLevel',
    title: '1.4 Obstacle Heights',
    choices: RouteChoices.ObstacleHeights,
    model: ref([1, 5]),
  },
  {
    key: 'longitudinalGradientLevel',
    title: '1.5 Path angle',
    choices: RouteChoices.LongitudinalGradientLevels,
    model: ref([1, 5]),
  },
  {
    key: 'widthLevel',
    title: '1.6 Path width',
    choices: RouteChoices.WidthSizes,
    model: ref([1, 5]),
  },
]

// Items to filter based on the route specific properties, like distance and duration
const routeItems = [
  {
    key: 'heightGain',
    title: '3.1 Height gain',
    ticks: { 1: '<150m', 2: '150m', 3: '500m', 4: '800m', 5: '>1200m' },
    model: ref([1, 5]),
  },
  {
    key: 'heightLoss',
    title: '3.2 Height loss',
    ticks: { 1: '<150m', 2: '150m', 3: '500m', 4: '800m', 5: '>1200m' },
    model: ref([1, 5]),
  },
  {
    key: 'duration',
    title: '3.3 Hike duration',
    ticks: { 1: '<1h', 2: '1h', 3: '2h', 4: '3h', 5: '>5h' },
    model: ref([1, 5]),
  },
  {
    key: 'distance',
    title: '3.4 Distance',
    ticks: { 1: '<3km', 2: '3km', 3: '6km', 4: '9km', 5: '>12km' },
    model: ref([1, 5]),
  },
]

// Boolean values to exclude routes, if they have one of the features
const exclusionCriteria = [
  { key: 'hasLadders', title: 'Ladders', model: ref(false) },
  { key: 'hasBridges', title: 'Suspension bridges', model: ref(false) },
  { key: 'hasStairs', title: 'Stairs or bridges with view across', model: ref(false) },
  { key: 'isVertigo', title: 'Exposed passages that cause vertigo', model: ref(false) },
]

function updateFilters(key, value) {
  routeStore.addFilter(key, value)
}

function updateCriterialFilter(key, enabled) {
  if (enabled) routeStore.addFilter(key)
  else routeStore.removeFilter(key)
}

function detailsToggled() {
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
    <template #title> Filters </template>
    <RangeSliderFilter
      v-model="technicalLevel"
      title="1 Global Technical Level"
      :choices="RouteChoices.TechnicalLevels"
      show-labels
      filter-key="technicalLevel"
      @end="updateFilters"
    />
    <v-switch
      v-model="details"
      label="Detailed Technical Level"
      hide-details
      color="primary"
      @update:model-value="detailsToggled"
    />
    <v-expand-transition>
      <div v-show="details">
        <RangeSliderFilter
          v-for="item in detailItems"
          :key="item.key"
          :title="item.title"
          :choices="item.choices"
          v-model="item.model.value"
          :filter-key="item.key"
          show-labels
          @end="updateFilters"
        />
      </div>
    </v-expand-transition>
    <v-divider class="mb-2" />
    <RangeSliderFilter
      v-model="riskLevel"
      title="2 Risk Level"
      :choices="RouteChoices.RiskLevels"
      show-labels
      filter-key="riskLevel"
      @end="updateFilters"
    />
    <v-divider class="mb-2" />
    <RangeSliderFilter
      v-for="item in routeItems"
      :key="item.key"
      :title="item.title"
      :ticks="item.ticks"
      v-model="item.model.value"
      :filter-key="item.key"
      @end="updateFilters"
    />
    <v-divider class="mb-2" />
    <div>4. Exclusion Criteria</div>
    <v-checkbox
      v-for="criteria in exclusionCriteria"
      :key="criteria.key"
      v-model="criteria.model.value"
      :label="criteria.title"
      hide-details
      density="compact"
      color="primary"
      @update:model-value="() => updateCriterialFilter(criteria.key, criteria.model.value)"
    />
  </v-card>
</template>

<style scoped>
:deep(.v-card-item) {
  padding: 0 0 12px;
}
</style>
