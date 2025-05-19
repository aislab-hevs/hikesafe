<script setup>
import { mdiArrowDownBold, mdiArrowLeftRight, mdiArrowUpBold, mdiClock } from '@mdi/js'

const props = defineProps({ route: { type: Object, required: true } })

const distance = (props.route.distance / 1000).toFixed(2)
const duration = (props.route.duration / 60).toFixed(1)

const indicators = [
  { key: 'distance', value: distance, icon: mdiArrowLeftRight, suffix: 'km' },
  { key: 'gain', value: props.route.heightGain, icon: mdiArrowUpBold, suffix: 'm' },
  { key: 'loss', value: props.route.heightLoss, icon: mdiArrowDownBold, suffix: 'm' },
  { key: 'duration', value: duration, icon: mdiClock, suffix: 'h' },
]
</script>

<template>
  <div v-for="indicator in indicators" :key="indicator.key" class="d-flex align-center">
    <v-icon :icon="indicator.icon" class="icon mr-1" size="20" />
    <span>{{ indicator.value }}</span>
    <span class="ml-1">{{ indicator.suffix }}</span>
  </div>
</template>

<style scoped></style>
