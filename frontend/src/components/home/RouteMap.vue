<script setup lang="ts">
import { computed } from 'vue'
import L from 'leaflet'
import type { Route } from '@/types/api-types'
import MapMarkers from '@/lib/map/map-markers.ts'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.ts'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import MarkerPopupMap from '@/components/map/MarkerPopupMap.vue'
import RouteMapControls from '@/components/route/RouteMapControls.vue'
import RoutePopup from '@/components/route/RoutePopup.vue'

const routeStore = useRouteStore()
const evaluationStore = useRouteEvaluationStore()

routeStore.loadRoutes()

const markers = computed<{ marker: L.Marker; value: Route }[]>(() => {
  return routeStore.filteredRoutes.map((route) => {
    const { lat, lng } = route.start!

    const marker: L.Marker = L.marker(L.latLng(lat, lng), {
      icon: MapMarkers.route((route as any)[evaluationStore.evaluation] - 1),
    })

    return { marker, value: route }
  })
})
</script>

<template>
  <MarkerPopupMap search :markers>
    <template #popup="{ selected }">
      <RoutePopup :route="selected" />
    </template>
    <template #control>
      <RouteMapControls />
    </template>
  </MarkerPopupMap>
</template>

<style scoped></style>
