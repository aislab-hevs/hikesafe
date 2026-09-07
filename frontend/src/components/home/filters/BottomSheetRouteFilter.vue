<script setup lang="ts">
import { computed } from 'vue'
import { mdiClose } from '@mdi/js'
import type { RouteLevel } from '@/lib/route-choices.ts'
import { type Feature, useRouteStore, type ValueFilterType } from '@/stores/useRouteStore.ts'
import {
  exclusionFilters,
  physicalFilterDetails,
  physicalFilters,
  riskFilters,
  technicalFilterDetails,
  technicalFilters,
} from '@/components/home/filters/RouteFilters.vue'
import type { FilterType } from '@/components/home/filters/elements/FilterButton.vue'
import RouteFeatureFilter from '@/components/home/filters/elements/RouteFeatureFilter.vue'
import RouteLevelFilter from '@/components/home/filters/elements/RouteLevelFilter.vue'
import RouteValueFilter from '@/components/home/filters/elements/RouteValueFilter.vue'

type ClearFilterMap = { [key in FilterType]: (RouteLevel | ValueFilterType | Feature)[] }

interface BottomSheetRouteFilterProps {
  type: FilterType
}

const props = defineProps<BottomSheetRouteFilterProps>()
const model = defineModel<boolean>({ default: false })

const routeStore = useRouteStore()

const clearFilterMap: ClearFilterMap = {
  technical: technicalFilters,
  risk: riskFilters,
  physical: physicalFilters,
  exclude: exclusionFilters,
}

const anyCurrentFilterActive = computed<boolean>(() =>
  clearFilterMap[props.type].some((filter) => routeStore.filters[filter]),
)

function onClear(): void {
  clearFilterMap[props.type].forEach((filter) => routeStore.removeFilter(filter))
}

function close(): void {
  model.value = false
}
</script>

<template>
  <v-bottom-sheet v-model="model" max-height="60%" scrollable>
    <v-card rounded="t-xl">
      <button class="closing-indicator" :aria-label="$t('general.close')" @click="close()" />
      <div class="d-flex align-center justify-space-between px-3 pb-1">
        <div class="text-title-large">{{ $t(`home.filters.${type}`) }}</div>
        <v-icon-btn
          :icon="mdiClose"
          variant="plain"
          :aria-label="$t('general.close')"
          @click="close()"
        />
      </div>
      <v-divider />
      <v-card-text class="py-3 px-3 d-flex flex-column ga-3">
        <template v-if="type === 'technical'">
          <RouteLevelFilter filter="technicalLevel" />
          <v-divider />
          <div class="d-flex flex-column ga-3">
            <RouteLevelFilter v-for="filter in technicalFilterDetails" :key="filter" :filter />
          </div>
        </template>
        <template v-else-if="type === 'risk'">
          <RouteLevelFilter v-for="filter in riskFilters as RouteLevel[]" :key="filter" :filter />
        </template>
        <template v-else-if="type === 'physical'">
          <RouteLevelFilter filter="physicalLevel" />
          <v-divider />
          <div class="d-flex flex-column ga-3">
            <RouteValueFilter
              v-for="detail in physicalFilterDetails"
              :key="detail"
              :type="detail"
            />
          </div>
        </template>
        <template v-else>
          <div class="mt-n2">
            <RouteFeatureFilter
              v-for="feature in exclusionFilters as Feature[]"
              :key="feature"
              :feature
            />
          </div>
        </template>
      </v-card-text>
      <v-divider />
      <div class="d-flex flex-column ga-3 pa-3">
        <div class="d-flex ga-3">
          <v-btn
            class="flex-1-1-0"
            variant="outlined"
            color="disabled"
            :disabled="!routeStore.anyFilterActive"
            @click="routeStore.clearFilter()"
          >
            {{ $t('home.filters.clearAll') }}
          </v-btn>
          <v-btn
            class="flex-1-1-0"
            variant="outlined"
            color="disabled"
            :disabled="!anyCurrentFilterActive"
            @click="onClear()"
          >
            {{ $t('general.clear') }}
          </v-btn>
        </div>
        <v-btn class="flex-grow-1" color="primary" @click="close()">
          {{ $t('home.filters.routesMatch', routeStore.filteredRoutes.length) }}
        </v-btn>
      </div>
    </v-card>
  </v-bottom-sheet>
</template>

<style scoped>
.closing-indicator {
  width: 25%;
  min-height: 4px;
  background-color: rgba(var(--v-theme-on-surface), 0.3);
  border-radius: 50px;
  margin: 12px auto;
  padding: 0;
  border: none;
}
</style>
