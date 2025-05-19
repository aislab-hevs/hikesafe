<script setup>
import { dangerColors } from '@/lib/danger-colors.js'
import RouteIndicators from '@/components/route/RouteIndicators.vue'

const props = defineProps({
  route: { type: Object },
  navigate: { type: Function },
})

const chips = [
  { label: 'Physical Level', level: props.route.physicalLevel },
  { label: 'Technical Level', level: props.route.technicalLevel },
  { label: 'Risk Level', level: props.route.riskLevel },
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
      <RouteIndicators :route="route" />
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
