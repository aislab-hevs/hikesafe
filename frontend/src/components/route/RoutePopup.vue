<script setup>
import { dangerColors } from '@/lib/danger-colors.js'
import { mdiArrowLeftRight, mdiClock, mdiMenuDown, mdiMenuUp } from '@mdi/js'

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
  { key: 'gain', value: props.route.heightGain, icon: mdiMenuUp, suffix: 'm' },
  { key: 'loss', value: props.route.heightLoss, icon: mdiMenuDown, suffix: 'm' },
  { key: 'duration', value: duration, icon: mdiClock, suffix: 'h' },
]
</script>

<template>
  <div @click="navigate(route.id)">
    <strong>{{ route.name }}</strong>
    <div class="value-container" style="margin-top: 0.25rem">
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
    <div class="value-container" style="margin-top: 0.5rem">
      <span v-for="indicator in indicators" :key="indicator.key">
        <v-icon :icon="indicator.icon" style="margin-right: 0.25rem" class="icon" />
        <span>{{ indicator.value }}</span>
        <span style="margin-left: 0.25rem">{{ indicator.suffix }}</span>
      </span>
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
