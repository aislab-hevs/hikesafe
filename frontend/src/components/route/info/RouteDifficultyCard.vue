<script setup lang="ts">
import { computed } from 'vue'
import { mdiAlert, mdiAlertOctagon, mdiGauge, mdiWalk } from '@mdi/js'
import type { Route } from '@/types/api-types'
import H4Title from '@/components/general/titles/H4Title.vue'
import KpiLevelCard from '@/components/general/kpi/KpiLevelCard.vue'

interface RouteDifficultyCardProps {
  route: Route | null
}

interface KpiCardData {
  key: string
  level: number
  icon: string
}

const props = defineProps<RouteDifficultyCardProps>()

const cardData = computed<KpiCardData[]>(() => [
  { key: 'physicalLevel', level: props.route?.physicalLevel ?? 1, icon: mdiWalk },
  { key: 'technicalLevel', level: props.route?.technicalLevel ?? 1, icon: mdiAlertOctagon },
  { key: 'riskLevel', level: props.route?.riskLevel ?? 1, icon: mdiAlert },
])
</script>

<template>
  <v-card class="pa-3 h-100 d-flex flex-column ga-3">
    <div class="d-flex ga-2 align-center">
      <v-icon :icon="mdiGauge" color="primary" />
      <H4Title>{{ $t('general.difficulty') }}</H4Title>
    </div>
    <div class="d-flex flex-row flex-grow-1 ga-3">
      <template v-if="!route">
        <v-skeleton-loader v-for="index in cardData.length" :key="index" class="flex-1-1-0" />
      </template>
      <template v-else>
        <KpiLevelCard
          v-for="data in cardData"
          :key="data.key"
          class="flex-1-1-0"
          :title="$t(`fieldNames.${data.key}`)"
          :level="data.level"
          :icon="data.icon"
        />
      </template>
    </div>
  </v-card>
</template>

<style scoped></style>
