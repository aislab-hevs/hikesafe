<script setup lang="ts">
import { computed } from 'vue'
import { mdiBridge, mdiFormatListBulleted, mdiImageFilterHdr, mdiLadder, mdiStairs } from '@mdi/js'
import type { Route } from '@/types/api-types'
import H4Title from '@/components/general/titles/H4Title.vue'
import KpiFeatureCard from '@/components/general/kpi/KpiFeatureCard.vue'

interface RouteFeatureCardProps {
  route: Route | null
}

const props = defineProps<RouteFeatureCardProps>()

const features = computed<{ key: string; icon: string; available: boolean }[]>(() => [
  { key: 'hasLadders', icon: mdiLadder, available: props.route?.hasLadders ?? false },
  { key: 'hasBridges', icon: mdiBridge, available: props.route?.hasBridges ?? false },
  { key: 'hasStairs', icon: mdiStairs, available: props.route?.hasStairs ?? false },
  { key: 'isVertigo', icon: mdiImageFilterHdr, available: props.route?.isVertigo ?? false },
])

function getTranslationKey(key: string, available: boolean): string {
  if (available) return `routeOverview.featureShort.available.${key}`
  return `routeOverview.featureShort.unavailable.${key}`
}
</script>

<template>
  <v-card class="pa-3 h-100 d-flex flex-column ga-3">
    <div class="d-flex ga-2 align-center">
      <v-icon :icon="mdiFormatListBulleted" color="primary" />
      <H4Title>{{ $t('routeOverview.routeFeatures') }}</H4Title>
    </div>
    <div class="flex-grow-1 card-container">
      <template v-if="!route">
        <v-skeleton-loader v-for="index in features.length" :key="index" />
      </template>
      <template v-else>
        <KpiFeatureCard
          v-for="feature in features"
          :key="feature.key"
          :title="$t(getTranslationKey(feature.key, feature.available))"
          :description="$t(`fieldNames.${feature.key}`)"
          :icon="feature.icon"
          :available="feature.available"
        />
      </template>
    </div>
  </v-card>
</template>

<style scoped>
.card-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
</style>
