<script setup>
import { onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import L from 'leaflet'
import LMap from '@/components/map/LMap.vue'
import RouteMapControls from '@/components/route/RouteMapControls.vue'
import RoutePopup from '@/components/route/RoutePopup.vue'
import MapLayers from '@/lib/map/map-layers.js'
import MapMarkers from '@/lib/map/map-markers.js'
import buildControl from '@/lib/map/map-vue-control.js'
import addMarkerPopup from '@/lib/map/marker-vue-popup.js'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.js'
import { useRouteStore } from '@/stores/useRouteStore.js'
import { useElementSize } from '@vueuse/core'

const mapRef = ref()
const mapReady = ref(false)

const router = useRouter()
const routeStore = useRouteStore()
const { width, height } = useElementSize(mapRef)

const mapSettings = buildControl(RouteMapControls)
const evaluationStore = useRouteEvaluationStore()

watchEffect(() => {
  if (!mapReady.value) return
  const group = mapRef.value.getGroup('routes')
  const navigateToRoute = (id) => router.push(`route/${id}`)
  const markers = routeStore.filteredRoutes.map((route) => {
    const { lat, lng } = route.start
    const start = L.latLng(lat, lng)
    const marker = L.marker(start, {
      icon: MapMarkers.route(route[evaluationStore.evaluation] - 1),
    })
    addMarkerPopup(marker, RoutePopup, { route, navigate: navigateToRoute })
    return marker
  })

  const featureGroup = L.featureGroup(markers)
  group.clearLayers()
  featureGroup.addTo(group)
})

watch([width, height], () => {
  if (!mapReady.value) return
  requestAnimationFrame(() => mapRef.value.getMap().invalidateSize())
})

onMounted(() => routeStore.loadRoutes())

onBeforeUnmount(() => {
  const map = mapRef.value.getMap()
  if (map) {
    map.removeControl(mapSettings)
    mapRef.value.getGroup('routes').clearLayers()
  }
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
  <LMap
    ref="mapRef"
    :layers="[MapLayers.swissTopo]"
    :groups="['routes']"
    :min-zoom="9"
    search
    class="map"
    @ready="onReady"
  />
</template>

<style scoped>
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
