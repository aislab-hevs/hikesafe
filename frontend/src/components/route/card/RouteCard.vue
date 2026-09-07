<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { mdiStar } from '@mdi/js'
import type { Route } from '@/types/api-types'
import type { RouteLevel } from '@/lib/route-choices.ts'
import RouteIndicators from '@/components/route/RouteIndicators.vue'

interface RouteCardProps {
  route: Route
  selected?: boolean
}

interface RouteCardEmits {
  click: []
}

type Level = Extract<RouteLevel, 'physicalLevel' | 'technicalLevel' | 'riskLevel'>

const props = withDefaults(defineProps<RouteCardProps>(), { selected: false })
defineEmits<RouteCardEmits>()

const cardRef = useTemplateRef('cardRef')

watch(
  () => props.selected,
  (selected) => {
    if (selected) {
      cardRef.value?.$el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  },
  { immediate: true },
)

const levels: { key: Level; prefix: string }[] = [
  { key: 'physicalLevel', prefix: 'P' },
  { key: 'technicalLevel', prefix: 'T' },
  { key: 'riskLevel', prefix: 'R' },
]
</script>

<template>
  <v-card
    ref="cardRef"
    class="pa-3 flex-shrink-0 unselectable route-card"
    :class="{ selected }"
    elevation="0"
    border
    @click="$emit('click')"
  >
    <div class="d-flex justify-space-between align-start mb-2">
      <div class="font-weight-bold text-body-large">{{ route.name }}</div>
      <div v-if="route.rating" class="d-flex align-center ga-1 text-body-medium">
        <v-icon :icon="mdiStar" size="16" color="amber-darken-1" />
        <div class="font-weight-bold">{{ route.rating.toFixed(1) }}</div>
        <div class="text-disabled">({{ route.numberOfRatings }})</div>
      </div>
      <div v-else class="text-disabled text-body-medium">
        {{ $t('routeOverview.rating.reviewsCount', 0) }}
      </div>
    </div>
    <div class="scroll-row d-flex justify-space-between ga-3">
      <div class="d-flex ga-1">
        <v-sheet
          v-for="level in levels"
          :key="level.key"
          class="px-1 text-body-medium"
          :color="`danger-${route[level.key]}`"
          rounded
          v-tooltip:bottom="$t(`fieldNames.${level.key}`)"
        >
          {{ level.prefix }}{{ route[level.key] }}
        </v-sheet>
      </div>
      <RouteIndicators class="d-flex flex-row text-body-medium" :route />
    </div>
  </v-card>
</template>

<style scoped>
.route-card {
  scroll-margin: 12px;
}

.selected {
  border: 1px solid rgba(var(--v-theme-primary), 0.6);
  background-color: rgba(var(--v-theme-primary), 0.2);
}

.scroll-row {
  overflow-x: auto;
  scrollbar-width: none;
}

.scroll-row::-webkit-scrollbar {
  display: none;
}
</style>
