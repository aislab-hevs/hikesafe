<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import H2Title from '@/components/general/titles/H2Title.vue'
import RouteOverviewButtons from '@/components/route/RouteOverviewButtons.vue'
import RouteRatingChip from '@/components/route/rating/RouteRatingChip.vue'

const routeOverviewStore = useRouteOverviewStore()
const { loading, route } = storeToRefs(routeOverviewStore)
</script>

<template>
  <div class="d-flex flex-column flex-md-row justify-space-between align-center ga-1 ga-md-3">
    <v-skeleton-loader class="title-loader" :loading type="text" elevation="0">
      <H2Title class="text-truncate w-100">{{ route?.name }}</H2Title>
    </v-skeleton-loader>
    <div class="d-flex align-center justify-md-end ga-3 w-100">
      <RouteRatingChip v-show="!loading" />
      <RouteOverviewButtons class="ml-auto ml-md-0" />
    </div>
  </div>
</template>

<style scoped>
.title-loader {
  width: 100%;
  background-color: transparent;
  height: 32px;
}

.title-loader > :deep(div) {
  margin-top: 0;
  margin-bottom: 0;
}
</style>
