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
import addMarkerPopup from '@/lib/map/marker-vue-popup.js'
import RoutePopup from '@/components/route/RoutePopup.vue'
import { useRouter } from 'vue-router'

const rootRef = ref()
const mapRef = ref()
const mapReady = ref(false)
const routes = ref([])

const router = useRouter()

const mapSettings = buildControl(RouteMapControls)
const evaluationStore = useRouteEvaluationStore()

watchEffect(() => {
  if (!mapReady.value) return
  const group = mapRef.value.getGroup('routes')
  const navigateToRoute = (id) => router.push(`route/${id}`)

  const markers = routes.value.map((route) => {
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

onMounted(() => HikeSafeService.getAllRoutes().then((data) => (routes.value = data)))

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
  <div id="root" ref="rootRef">
    <LMap
      v-if="rootRef"
      ref="mapRef"
      :layers="[MapLayers.swissTopo]"
      :groups="['routes']"
      :min-zoom="9"
      search
      class="map"
      @ready="onReady"
      :style="{ height: `${rootRef.offsetHeight}px` }"
    />
  </div>
</template>

<style scoped>
#root {
  margin: 1rem;
  flex-grow: 1;
}

:deep(.map) {
  width: 100%;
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
