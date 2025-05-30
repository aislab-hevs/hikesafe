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
// Component uses the filtered routes from the store
const routeStore = useRouteStore()
const { width, height } = useElementSize(mapRef)

const mapSettings = buildControl(RouteMapControls)
const evaluationStore = useRouteEvaluationStore()

// Once the map is ready and/or the filters have been updated, add markers for each route to the map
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

    // The marker popups are separate Vue instances that are created, the first time the popup is
    // opened. They get removed, before the component gets unmounted.
    // This was done, so that the popups can use Vuetify components.
    addMarkerPopup(marker, RoutePopup, { route, navigate: navigateToRoute })
    return marker
  })

  const featureGroup = L.featureGroup(markers)
  group.clearLayers()
  featureGroup.addTo(group)
})

// Leaflet does not auto adjust the map size, when the parent changes the size.
// This needs to be done manually.
watch([width, height], () => {
  if (!mapReady.value) return
  // Request animation frame, to wait until the size change is finished
  requestAnimationFrame(() => mapRef.value.getMap().invalidateSize())
})

onMounted(() => routeStore.loadRoutes())

onBeforeUnmount(() => {
  const map = mapRef.value.getMap()
  if (map) {
    map.removeControl(mapSettings)
    // Clear layers triggers the Vue instance unmount.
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
