<script setup>
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import L from 'leaflet'
import HikeSafeService from '@/service/HikeSafeService.js'
import { ref } from 'vue'
import MapMarkers from '@/lib/map/map-markers.js'
import useSettings, { Settings } from '@/composables/useSettings.js'

const mapRef = ref()
const { get } = useSettings(Settings.RouteEvaluation)

async function getData() {
  const routes = await HikeSafeService.getAllRoutes()

  const group = mapRef.value.getGroup('routes')
  group.clearLayers()
  console.log(routes)
  console.log(get())

  routes.forEach((route) => {
    const { lat, lng } = route.start
    const start = L.latLng(lat, lng)
    L.marker(start, { icon: MapMarkers.route(route.technicalLevel) }).addTo(group)
  })
}

const ready = (map) => {
  const baseMaps = {
    OpenStreetMap: MapLayers.openStreetMap,
    OpenTopoMap: MapLayers.openTopoMap,
    SwissTopo: MapLayers.swissTopo,
  }

  L.control.layers(baseMaps).addTo(map)
}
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
