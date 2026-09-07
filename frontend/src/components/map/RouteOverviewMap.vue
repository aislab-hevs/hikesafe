<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import L from 'leaflet'
import type { Coordinates, Pod } from '@/types/api-types'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RoutePodMap from '@/components/map/RoutePodMap.vue'

const selectedPod = defineModel<Pod | null>()
const highlightedLocation = defineModel<Coordinates | null>('highlightedLocation', {
  default: null,
})

const mapRef = useTemplateRef<InstanceType<typeof RoutePodMap>>('mapRef')

const routeOverviewStore = useRouteOverviewStore()
const { route, loading } = storeToRefs(routeOverviewStore)

watch([mapRef, highlightedLocation], setHighlightedLocation)

const unwatch = watch(
  [() => mapRef.value?.getMap(), route],
  () => {
    if (!route.value) return
    const map = mapRef.value?.getMap()
    if (!map) return

    const group: L.LayerGroup | undefined = mapRef.value?.getGroup('hitbox')
    if (!group) return

    const coordinates: L.LatLng[] = route.value.points.map(({ lat, lng }) => L.latLng(lat, lng))
    const line: L.Polyline = L.polyline(coordinates, { color: 'transparent', weight: 64 }).addTo(
      group,
    )

    line.on('mousemove', (event: L.LeafletMouseEvent) => {
      const latlng: L.LatLng = map.layerPointToLatLng(line.closestLayerPoint(event.layerPoint))
      highlightedLocation.value = { lat: latlng.lat, lng: latlng.lng }
    })

    line.on('mouseout', () => (highlightedLocation.value = null))

    unwatch()
  },
  { immediate: true },
)

function setHighlightedLocation(): void {
  const map = mapRef.value?.getMap()
  if (!map) return

  const group: L.LayerGroup | undefined = mapRef.value?.getGroup('highlight')
  if (!group) return

  group.clearLayers()
  if (highlightedLocation.value) {
    L.circleMarker(highlightedLocation.value, {
      radius: 5,
      color: 'black',
      fillColor: 'black',
      fillOpacity: 0.5,
      weight: 2,
      interactive: false,
    }).addTo(group)
  }
}
</script>

<template>
  <RoutePodMap
    ref="mapRef"
    v-model="selectedPod"
    :route="route?.points ?? []"
    :pods="routeOverviewStore.filteredPods"
    :loading
    :groups="['highlight', 'hitbox']"
    route-markers
    show-pod-dialog-navigation-buttons
    @next="routeOverviewStore.nextPod()"
    @previous="routeOverviewStore.previousPod()"
  />
</template>

<style scoped></style>
