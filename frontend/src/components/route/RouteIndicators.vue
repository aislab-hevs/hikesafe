<script setup lang="ts">
import { computed } from 'vue'
import { mdiArrowDownBold, mdiArrowLeftRight, mdiArrowUpBold, mdiClock } from '@mdi/js'
import type { Route } from '@/types/api-types'

interface RouteIndicatorsProps {
  route: Route
}

interface Indicator {
  key: string
  value: string | number
  icon: string
  suffix: string
}

const props = defineProps<RouteIndicatorsProps>()

const distance = computed<string>(() => (props.route.distance / 1000).toFixed(2))
const duration = computed<string>(() => (props.route.duration / 60).toFixed(1))

const indicators = computed<Indicator[]>(() => [
  { key: 'distance', value: distance.value, icon: mdiArrowLeftRight, suffix: 'km' },
  { key: 'gain', value: props.route.heightGain, icon: mdiArrowUpBold, suffix: 'm' },
  { key: 'loss', value: props.route.heightLoss, icon: mdiArrowDownBold, suffix: 'm' },
  { key: 'duration', value: duration.value, icon: mdiClock, suffix: 'h' },
])
</script>

<template>
  <div v-for="indicator in indicators" :key="indicator.key" class="d-flex align-center">
    <v-icon class="icon mr-1" :icon="indicator.icon" size="20" />
    <span>{{ indicator.value }}</span>
    <span class="ml-1">{{ indicator.suffix }}</span>
  </div>
</template>

<style scoped></style>
