<script setup lang="ts">
import { computed, useTemplateRef, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { storeToRefs } from 'pinia'
import L from 'leaflet'
import type { Route } from '@/types/api-types'
import MapMarkers from '@/lib/map/map-markers.ts'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.ts'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import MarkerPopupMap, { type MarkerPopupMapModel } from '@/components/map/MarkerPopupMap.vue'
import RouteMapControls from '@/components/route/RouteMapControls.vue'
import RoutePopup from '@/components/route/RoutePopup.vue'

interface Marker {
  marker: L.Marker
  value: Route
}

const routeStore = useRouteStore()
const evaluationStore = useRouteEvaluationStore()

const { mdAndUp } = useDisplay()
const { selectedRoute } = storeToRefs(routeStore)

const mapRef = useTemplateRef<InstanceType<typeof MarkerPopupMap>>('mapRef')

const markers = computed<Marker[]>(() => {
  return routeStore.filteredRoutes.map((route) => {
    const { lat, lng } = route.start!

    const marker: L.Marker = L.marker(L.latLng(lat, lng), {
      icon: MapMarkers.route((route as any)[evaluationStore.evaluation]),
    })

    return { marker, value: route }
  })
})

const selected = computed<MarkerPopupMapModel | undefined>(() => {
  return markers.value.find((marker) => marker.value.id === selectedRoute.value?.id)
})

watch(selectedRoute, () => {
  const map = mapRef.value?.getMap()
  if (selectedRoute.value?.start && map) {
    map.panTo(L.latLng(selectedRoute.value.start.lat, selectedRoute.value.start.lng), {
      animate: true,
    })
  }
})

function onModelUpdate(markerPopupMapModel: MarkerPopupMapModel | undefined): void {
  routeStore.setSelectedRoute(markerPopupMapModel?.value ?? null)
}
</script>

<template>
  <MarkerPopupMap
    ref="mapRef"
    :model-value="selected"
    :search="mdAndUp"
    :markers
    :auto-pan="false"
    :popup-hover="false"
    @update:model-value="onModelUpdate"
  >
    <template #popup>
      <RoutePopup :route="selected?.value" />
    </template>
    <template #control>
      <RouteMapControls />
    </template>
  </MarkerPopupMap>
</template>

<style scoped></style>
