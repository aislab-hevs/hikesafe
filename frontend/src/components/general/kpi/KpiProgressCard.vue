<script setup lang="ts">
import { computed } from 'vue'

interface KpiProgressCardProps {
  title?: string
  itemName: string
  unit?: string
  icon?: string
  color?: string
  current: number
  max: number
}

const props = withDefaults(defineProps<KpiProgressCardProps>(), { color: 'primary' })

const progress = computed<number>(() => (props.current / props.max) * 100)
</script>

<template>
  <v-card class="w-100 pa-3 d-flex flex-column justify-space-between" elevation="0" border>
    <div v-if="title" class="text-title-medium unselectable">{{ title }}</div>
    <div class="d-flex justify-space-between align-end mb-1">
      <div class="d-flex align-end">
        <div :class="`text-${color}`" class="text-headline-large font-weight-bold">
          {{ current }}/{{ max }} {{ itemName }}
        </div>
        <div v-if="unit" class="ml-2 unselectable">{{ unit }}</div>
      </div>
      <v-avatar v-if="icon" :color rounded>
        <v-icon :icon />
      </v-avatar>
    </div>
    <v-progress-linear :color rounded :model-value="progress" :height="9" />
  </v-card>
</template>

<style scoped></style>
