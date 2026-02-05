<script setup lang="ts">
import { computed } from 'vue'
import { dangerColors } from '@/lib/danger-colors.ts'

interface KpiLevelCardProps {
  title: string
  level: number
  icon: string
}

const props = defineProps<KpiLevelCardProps>()

const color = computed<string>(() => dangerColors[props.level - 1] ?? dangerColors[0])
</script>

<template>
  <v-card class="pa-3 d-flex flex-column align-center ga-1 justify-center" elevation="0" border>
    <div class="text-title-medium text-center unselectable">{{ title }}</div>
    <div class="d-flex ga-3 align-end">
      <div :style="{ color }" class="text-headline-large font-weight-bold">
        {{ level }}
      </div>
      <v-avatar :color rounded variant="tonal">
        <v-icon :icon />
      </v-avatar>
    </div>
    <div class="d-flex ga-2 mt-2">
      <div
        v-for="n in 5"
        :key="n"
        class="circle"
        :style="{ backgroundColor: level! >= n ? color : 'transparent', borderColor: color }"
      />
    </div>
  </v-card>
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
</style>
