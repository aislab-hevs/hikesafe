<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Route } from '@/types/api-types'
import { dangerColors } from '@/lib/danger-colors.ts'
import RouteIndicators from '@/components/route/RouteIndicators.vue'

interface RoutePopupProps {
  route: Route
}

const props = defineProps<RoutePopupProps>()

const router = useRouter()

const chips = computed<{ label: string; level: number }[]>(() => [
  { label: 'physicalLevel', level: props.route.physicalLevel },
  { label: 'technicalLevel', level: props.route.technicalLevel },
  { label: 'riskLevel', level: props.route.riskLevel },
])
</script>

<template>
  <div @click="router.push(`route/${route.id}`)">
    <strong>{{ route.name }}</strong>
    <div class="value-container mt-1">
      <v-chip
        v-for="chip in chips"
        :key="chip.label"
        variant="flat"
        size="small"
        :color="dangerColors[chip.level - 1]"
        label
      >
        {{
          $t(`fieldNames.numbered`, {
            label: $t(`fieldNames.${chip.label}`),
            level: chip.level,
          })
        }}
      </v-chip>
    </div>
    <div class="value-container mt-2">
      <RouteIndicators :route />
    </div>
  </div>
</template>

<style scoped>
.value-container {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}
</style>
