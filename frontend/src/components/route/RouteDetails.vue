<script setup lang="ts">
import type { Route } from '@/types/api-types'
import RouteDetailsCard from '@/components/route/info/RouteDetailsCard.vue'
import RouteDifficultyCard from '@/components/route/info/RouteDifficultyCard.vue'
import RouteFeatureCard from '@/components/route/info/RouteFeatureCard.vue'

interface RouteDetailsProps {
  route: Route | null
}

defineProps<RouteDetailsProps>()
</script>

<template>
  <div class="details-container">
    <RouteDetailsCard :route />
    <RouteDifficultyCard :route />
    <RouteFeatureCard :route />
  </div>
</template>

<style scoped>
.details-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

@media (max-width: 840px) {
  .details-container {
    grid-template-columns: 1fr;
  }
}
</style>
