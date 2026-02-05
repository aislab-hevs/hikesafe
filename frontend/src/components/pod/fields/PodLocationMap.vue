<script setup lang="ts">
import { computed, onWatcherCleanup, ref, useTemplateRef, watch } from 'vue'
import L from 'leaflet'
import type { Pod } from '@/types/api-types'
import MapMarkers from '@/lib/map/map-markers.ts'
import H3Title from '@/components/general/titles/H3Title.vue'
import LMap from '@/components/map/LMap.vue'

const model = defineModel<Pod>()

const map = useTemplateRef('map')
const ready = ref<boolean>(false)

const center = computed<[number, number]>(() => [
  model.value?.location.lat ?? 46.198526,
  model.value?.location.lng ?? 7.3824137,
])

watch([() => model.value?.location, ready], () => {
  if (!map.value || !ready.value || !model.value) return

  const group: L.LayerGroup = map.value.getGroup('pod')!
  group.clearLayers()

  const marker: L.Marker = L.marker(L.latLng(model.value.location.lat, model.value.location.lng), {
    icon: MapMarkers.pod(model.value.technicalLevel - 1),
    draggable: true,
  })

  marker.addTo(group)
  marker.on('click', () => centerMarker(marker))
  marker.on('dragend', () => {
    const location: L.LatLng = centerMarker(marker)
    model.value!.location = { lat: location.lat, lng: location.lng }
  })

  onWatcherCleanup(() => {
    try {
      marker.off()
    } catch {}
  })
})

function onReady(): void {
  ready.value = true
}

function centerMarker(marker: L.Marker): L.LatLng {
  const location: L.LatLng = marker.getLatLng()
  map.value?.getMap()?.setView(location)
  return location
}
</script>

<template>
  <div class="map-container d-flex flex-column ga-1">
    <div class="d-flex align-end justify-space-between">
      <H3Title>{{ $t('podEditor.location') }}</H3Title>
      <span class="ml-2 text-right">{{ $t('podEditor.locationHelp') }}</span>
    </div>
    <LMap
      ref="map"
      mapId="pod-location-map"
      :center
      :zoom="17"
      :groups="['pod']"
      @ready="onReady"
    />
  </div>
</template>

<style scoped>
.map-container {
  min-height: 40%;
  width: 100%;
}

#pod-location-map {
  border-radius: 5px;
}
</style>
