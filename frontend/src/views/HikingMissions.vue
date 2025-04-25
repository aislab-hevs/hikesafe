<script setup>
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import L from 'leaflet'
import HikeSafeService from '@/service/HikeSafeService.js'
import { onBeforeUnmount, ref } from 'vue'
import MapMarkers from '@/lib/map/map-markers.js'
import buildControl from '@/lib/map/map-vue-control.js'
import RouteMapControls from '@/components/route/RouteMapControls.vue'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.js'

const mapRef = ref()
const mapSettings = buildControl(RouteMapControls)
const evaluationStore = useRouteEvaluationStore()

async function getData() {
  const routes = await HikeSafeService.getAllRoutes()

  const group = mapRef.value.getGroup('routes')
  group.clearLayers()

  routes.forEach((route) => {
    const { lat, lng } = route.start
    const start = L.latLng(lat, lng)
    L.marker(start, { icon: MapMarkers.route(route[evaluationStore.evaluation] - 1) }).addTo(group)
  })
}

const ready = (map) => {
  const baseMaps = {
    OpenStreetMap: MapLayers.openStreetMap,
    OpenTopoMap: MapLayers.openTopoMap,
    SwissTopo: MapLayers.swissTopo,
  }

  L.control.layers(baseMaps).addTo(map)
  map.addControl(mapSettings)
}

onBeforeUnmount(() => {
  const map = mapRef.value.getMap()
  if (map) map.removeControl(mapSettings)
})
</script>

<template>
  <div id="root">
    <v-btn @click="getData">Test</v-btn>
    <LMap
      ref="mapRef"
      :layers="[MapLayers.swissTopo]"
      :groups="['routes']"
      :min-zoom="9"
      search
      class="map"
      @ready="ready"
    />
  </div>
</template>

<style scoped>
#root {
  margin: 1rem;
}

:deep(.map) {
  height: 800px;
  margin-bottom: 1rem;
  width: 100%;
  z-index: 1;
}
</style>
