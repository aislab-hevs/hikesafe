<script setup lang="ts">
import { computed } from 'vue'
import DangerColors from '@/lib/danger-colors.ts'

interface LevelIndicatorProps {
  level: number
  maxLevel?: number
  variant?: 'dots' | 'lines'
}

const props = withDefaults(defineProps<LevelIndicatorProps>(), { maxLevel: 5, variant: 'dots' })

const color = computed<string>(() => DangerColors.getLevelColor(props.level))

function getColor(index: number): string {
  // if (props.variant === 'dots') return props.level >= index ? color.value : 'transparent'
  return props.level >= index ? color.value : 'transparent'
}
</script>

<template>
  <div
    class="d-flex align-center justify-space-between"
    :class="variant === 'dots' ? 'ga-2' : 'ga-1'"
  >
    <div
      v-for="index in maxLevel"
      :key="index"
      :class="{
        circle: variant === 'dots',
        line: variant === 'lines',
      }"
      :style="{ backgroundColor: getColor(index), borderColor: color }"
    />
  </div>
</template>

<style scoped>
.circle {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  border-width: 1px;
  border-style: solid;
  border-color: rgb(var(--v-theme-surface-variant));
}

.line {
  height: 0.5rem;
  flex-grow: 1;
  border-radius: 0.5rem;
  border-width: 1px;
  border-style: solid;
  border-color: rgb(var(--v-theme-surface-variant));
}
</style>
