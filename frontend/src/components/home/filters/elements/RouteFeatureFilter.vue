<script setup lang="ts">
import { computed } from 'vue'
import { type Feature, useRouteStore } from '@/stores/useRouteStore.ts'

interface RouteFeatureFilterProps {
  feature: Feature
}

const props = defineProps<RouteFeatureFilterProps>()
const routeStore = useRouteStore()

const selected = computed<boolean>(() => routeStore.filters[props.feature] ?? false)

function onSelect(value: boolean): void {
  if (value) routeStore.addFeatureFilter(props.feature)
  else routeStore.removeFilter(props.feature)
}
</script>

<template>
  <v-checkbox
    :model-value="selected"
    :label="$t(`home.filterTitles.${feature}`)"
    @update:model-value="(value) => onSelect(!!value)"
  />
</template>

<style scoped></style>
