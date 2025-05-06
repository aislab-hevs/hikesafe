<script setup>
import { dangerColors } from '@/lib/danger-colors.js'
import { mdiArrowDownBold, mdiArrowLeftRight, mdiArrowUpBold, mdiClock } from '@mdi/js'

const props = defineProps({
  route: { type: Object },
  navigate: { type: Function },
})

const chips = [
  { label: 'Physical Level', level: props.route.physicalLevel },
  { label: 'Technical Level', level: props.route.technicalLevel },
  { label: 'Risk Level', level: props.route.riskLevel },
]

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
  <div @click="navigate(route.id)">
    <strong>{{ route.name }}</strong>
    <div class="value-container mt-1">
      <v-chip
        v-for="chip in chips"
        :key="chip.label"
        variant="flat"
        size="small"
        :color="dangerColors[chip.level - 1]"
        label
        class="unselectable"
        >{{ chip.label }}: {{ chip.level }}</v-chip
      >
    </div>
    <div class="value-container mt-2">
      <div v-for="indicator in indicators" :key="indicator.key" class="d-flex align-center">
        <v-icon :icon="indicator.icon" class="icon mr-1" size="20" />
        <span>{{ indicator.value }}</span>
        <span class="ml-1">{{ indicator.suffix }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.value-container {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

.icon {
  font-weight: 600;
}
</style>
