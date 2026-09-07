<script setup lang="ts">
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { mdiMap } from '@mdi/js'
import type { Coordinates, Pod } from '@/types/api-types'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RouteElevationChart from '@/components/route/info/RouteElevationChart.vue'
import RouteImageViewer from '@/components/route/info/RouteImageViewer.vue'
import RouteInfoCardTitle from '@/components/route/RouteInfoCardTitle.vue'
import RouteOverviewMap from '@/components/map/RouteOverviewMap.vue'
import RoutePodFilter from '@/components/route/RoutePodFilter.vue'
import RoutePodSelector from '@/components/route/RoutePodSelector.vue'

const routeOverviewStore = useRouteOverviewStore()

const selectedMapPod = ref<Pod | null>(null)
const highlightedLocation = ref<Coordinates | null>(null)

const { route, selectedPod, images, currentImage } = storeToRefs(routeOverviewStore)

watch(selectedMapPod, () => {
  if (selectedMapPod.value) routeOverviewStore.setSelectedPod(selectedMapPod.value)
})

watch(selectedPod, () => {
  if (selectedPod.value == null) return
  if (selectedPod.value.id == selectedMapPod.value?.id) return
  selectedMapPod.value = selectedPod.value
})

watch(currentImage, openImagePod)

function openImagePod(): void {
  const podId: number | undefined = images.value[currentImage.value]?.podId
  if (podId) {
    selectedMapPod.value = routeOverviewStore.setSelectedPodById(podId)
  }
}
</script>

<template>
  <div class="bottom-container">
    <v-card class="map-container pa-3 ga-3 d-flex flex-column">
      <div class="route-map-title-container">
        <RouteInfoCardTitle :title="$t('routeOverview.routeMap')" :icon="mdiMap" />
        <RoutePodSelector />
        <RoutePodFilter />
      </div>
      <RouteOverviewMap
        v-model="selectedMapPod"
        v-model:highlighted-location="highlightedLocation"
      />
    </v-card>
    <div class="d-flex flex-column ga-3">
      <RouteElevationChart
        v-model:highlighted-location="highlightedLocation"
        class="info-card flex-1-1-0"
        :route
      />
      <RouteImageViewer class="info-card flex-1-1-0" @click="openImagePod()" />
    </div>
  </div>
</template>

<style scoped>
.map {
  border-radius: 5px;
  height: 600px;
}

:deep(.leaflet-popup-content) {
  margin-left: 20px;
  margin-right: 20px;
}

.route-map-title-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.bottom-container {
  display: grid;
  grid-template-columns: calc((100% - 24px) * 2 / 3 + 12px) calc((100% - 24px) / 3);
  gap: 12px;
}

@media (max-width: 840px) {
  .bottom-container {
    grid-template-columns: 1fr;
  }

  .map {
    height: 50vh;
  }

  .info-card {
    min-height: 300px;
  }
}
</style>
