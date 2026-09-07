<script setup lang="ts">
import { computed } from 'vue'
import { mdiArrowDownBold, mdiArrowLeftRight, mdiArrowUpBold, mdiClock } from '@mdi/js'
import type { Route } from '@/types/api-types'

interface RouteIndicatorsProps {
  route: Route
}

interface Indicator {
  key: 'distance' | 'heightGain' | 'heightLoss' | 'duration'
  value: string | number
  icon: string
  suffix: string
}

const props = defineProps<RouteIndicatorsProps>()

const distance = computed<string>(() => (props.route.distance / 1000).toFixed(2))
const duration = computed<string>(() => (props.route.duration / 60).toFixed(1))

const indicators = computed<Indicator[]>(() => [
  { key: 'distance', value: distance.value, icon: mdiArrowLeftRight, suffix: 'km' },
  { key: 'heightGain', value: props.route.heightGain, icon: mdiArrowUpBold, suffix: 'm' },
  { key: 'heightLoss', value: props.route.heightLoss, icon: mdiArrowDownBold, suffix: 'm' },
  { key: 'duration', value: duration.value, icon: mdiClock, suffix: 'h' },
])
</script>

<template>
  <div class="d-flex ga-3">
    <div
      v-for="indicator in indicators"
      :key="indicator.key"
      class="d-flex align-center ga-1 unselectable"
      :aria-label="$t(`fieldNames.${indicator.key}`)"
      v-tooltip:bottom="$t(`fieldNames.${indicator.key}`)"
    >
      <v-icon :icon="indicator.icon" size="16" />
      <span>{{ indicator.value }}</span>
      <span>{{ indicator.suffix }}</span>
    </div>
  </div>
</template>

<style scoped></style>
