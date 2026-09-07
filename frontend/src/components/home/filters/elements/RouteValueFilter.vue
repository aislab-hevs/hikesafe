<script setup lang="ts">
import { computed } from 'vue'
import { useRouteStore, type ValueFilterType } from '@/stores/useRouteStore.ts'

interface RouteValueFilterProps {
  type: ValueFilterType
}

type RouteValueFilterOptions = Record<ValueFilterType, RouteValueFilterOption[]>

interface RouteValueFilterOption {
  label: string
  value: number | null
}

const props = defineProps<RouteValueFilterProps>()
const routeStore = useRouteStore()

const selected = computed<number | null>(() => routeStore.filters[props.type] ?? null)

function onSelect(value: number | null): void {
  if (!value) routeStore.removeFilter(props.type)
  else routeStore.addValueFilter(props.type, value)
}

const filterOptions: RouteValueFilterOptions = {
  heightGain: [
    { label: 'any', value: null },
    { label: '≤ 500 m', value: 500 },
    { label: '≤ 800 m', value: 800 },
    { label: '≤ 1200 m', value: 1200 },
  ],
  heightLoss: [
    { label: 'any', value: null },
    { label: '≤ 500 m', value: 500 },
    { label: '≤ 800 m', value: 800 },
    { label: '≤ 1200 m', value: 1200 },
  ],
  duration: [
    { label: 'any', value: null },
    { label: '≤ 1 h', value: 60 },
    { label: '≤ 2 h', value: 120 },
    { label: '≤ 3 h', value: 180 },
  ],
  distance: [
    { label: 'any', value: null },
    { label: '≤ 3 km', value: 3000 },
    { label: '≤ 6 km', value: 6000 },
    { label: '≤ 9 km', value: 9000 },
    { label: '≤ 12 km', value: 12000 },
  ],
}
</script>

<template>
  <div>
    <div>{{ $t(`home.filterTitles.${type}`) }}</div>
    <v-chip-group
      :model-value="selected"
      class="chip-group"
      color="primary"
      column
      mandatory
      @update:model-value="onSelect"
    >
      <v-chip v-for="option in filterOptions[type]" :key="option.label" :value="option.value">
        {{ option.value ? option.label : $t('home.filters.any') }}
      </v-chip>
    </v-chip-group>
  </div>
</template>

<style scoped>
.chip-group {
  max-width: 350px;
}
</style>
