<script setup>
import { onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import L from 'leaflet'
import MapLayers from '@/lib/map/map-layers.js'
import MapMarkers from '@/lib/map/map-markers.js'
import buildControl from '@/lib/map/map-vue-control.js'
import HikeSafeService from '@/service/HikeSafeService.js'
import LMap from '@/components/map/LMap.vue'
import RouteMapControls from '@/components/route/RouteMapControls.vue'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.js'
import { routeTooltip } from '@/lib/map/tooltip-builder.js'
import { useRouter } from 'vue-router'

const mapRef = ref()
const mapReady = ref(false)
const routes = ref([])

const mapSettings = buildControl(RouteMapControls)
const evaluationStore = useRouteEvaluationStore()

const router = useRouter()

watchEffect(() => {
  if (!mapReady.value) return
  const group = mapRef.value.getGroup('routes')

  const markers = routes.value.map((route) => {
    const { lat, lng } = route.start
    const start = L.latLng(lat, lng)
    const marker = L.marker(start, {
      icon: MapMarkers.route(route[evaluationStore.evaluation] - 1),
    })

    // Add popup
    const content = L.DomUtil.create('div', '')
    content.innerHTML = routeTooltip(route)
    marker.bindPopup(content, { maxWidth: 400 })

    L.DomEvent.addListener(content, 'click', () => {
      router.push(`route/${route.id}`)
    })

    return marker
  })

  const featureGroup = L.featureGroup(markers)
  group.clearLayers()
  featureGroup.addTo(group)
})

onMounted(() => HikeSafeService.getAllRoutes().then((data) => (routes.value = data)))

onBeforeUnmount(() => {
  const map = mapRef.value.getMap()
  if (map) map.removeControl(mapSettings)
})

function onReady(map) {
  const baseMaps = {
    OpenStreetMap: MapLayers.openStreetMap,
    OpenTopoMap: MapLayers.openTopoMap,
    SwissTopo: MapLayers.swissTopo,
  }

  L.control.layers(baseMaps).addTo(map)
  map.addControl(mapSettings)
  mapReady.value = true
}
</script>

<template>
  <div id="root">
    <LMap
      ref="mapRef"
      :layers="[MapLayers.swissTopo]"
      :groups="['routes']"
      :min-zoom="9"
      search
      class="map"
      @ready="onReady"
    />
  </div>
</template>

<style scoped>
#root {
  margin: 1rem;
  flex-grow: 1;
}

:deep(.map) {
  height: 100%;
  margin-bottom: 1rem;
  width: 100%;
  z-index: 1;
}

:deep(.leaflet-popup:hover) {
  cursor: pointer;
}

:deep(.leaflet-popup:hover .leaflet-popup-content-wrapper) {
  background-color: #f4f4f4;
}

:deep(.leaflet-popup:hover .leaflet-popup-tip) {
  background-color: #f4f4f4;
}
</style>
