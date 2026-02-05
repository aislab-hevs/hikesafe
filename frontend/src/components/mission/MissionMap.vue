<script setup lang="ts">
import { onWatcherCleanup, reactive, ref, useTemplateRef, watch, watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import L from 'leaflet'
import { mdiAdjust, mdiSync } from '@mdi/js'
import type { Coordinates, Segment } from '@/types/api-types'
import SwissTopoService from '@/service/SwissTopoService.ts'
import MapLayers from '@/lib/map/map-layers.ts'
import { useSegmentStore } from '@/stores/useSegmentStore.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import LMap from '@/components/map/LMap.vue'

interface MissionMapProps {
  showOnlySelected: boolean
}

const props = withDefaults(defineProps<MissionMapProps>(), { showOnlySelected: false })

const mapRef = useTemplateRef<InstanceType<typeof LMap>>('mapRef')
const mapReady = ref<boolean>(false)
const zoom = ref<number>(10)
const center = reactive<Coordinates>({ lat: 46.198526, lng: 7.3824137 })

const fetchingSegments = ref<boolean>(false)
const segments = ref<Segment[]>([])

const layer: L.TileLayer = MapLayers.getSwissTopo()

const missionStore = useMissionStore()
const segmentStore = useSegmentStore()

const { loading } = storeToRefs(missionStore)

// Gets the segment data from SwissTopo, once the map is ready and the user has zoomed in
watchEffect(() => {
  if (zoom.value >= 12 && !fetchingSegments.value && !segments.value.length && mapReady.value) {
    const controller = new AbortController()
    const getData = async () => {
      if (!mapRef.value) return

      fetchingSegments.value = true
      try {
        const polyLineGroup = mapRef.value.getGroup('polyline')!
        const loadingGroup = mapRef.value.getGroup('loading')!

        segmentStore.clearSegments(polyLineGroup)
        addLoadingCircle(loadingGroup, center)

        // Save the segments in a ref, they are added to the map in another watcher
        segments.value = await SwissTopoService.fetchAllSegments(
          center.lat,
          center.lng,
          controller.signal,
        )

        clearLoadingCircle(loadingGroup)
      } finally {
        fetchingSegments.value = false
      }
    }

    // Abort the current SwissTopo call, if the watch effect gets triggered again
    onWatcherCleanup(() => {
      controller.abort()
    })

    getData()
  }
})

// Watcher for the segments and showOnlySelected prop
// This was separated from the watchEffect, to prevent unnecessary API calls
watch([segments, () => props.showOnlySelected], () => {
  if (!segments.value.length) return

  const polyLineGroup = mapRef.value!.getGroup('polyline')!
  const selectedIds = segmentStore.selectedSegments.map((segment) => segment.id)
  const segmentsToShow = props.showOnlySelected
    ? segments.value.filter((segment) => selectedIds.includes(segment.id))
    : segments.value

  segmentStore.clearSegments(polyLineGroup)
  segmentStore.addSegments(polyLineGroup, segmentsToShow)
})

// Load mission data
watch(loading, () => {
  if (!mapReady.value || loading.value) return
  const map = mapRef.value!.getMap()!
  const polyLineGroup = mapRef.value!.getGroup('polyline')!

  const missionCenter = segmentStore.addSelectedSegmentsToMapGroup(polyLineGroup)
  center.lat = missionCenter.lat
  center.lng = missionCenter.lng
  map.flyTo(missionCenter, 14, { animate: false })
})

function handleMapReady(map: L.Map | undefined | null): void {
  zoom.value = map!.getZoom()
  handleSetCenter(map!.getCenter())
  mapReady.value = true
}

function handleSetCenter(mapCenter: L.LatLng | Coordinates): void {
  center.lat = mapCenter.lat
  center.lng = mapCenter.lng
  segments.value = []
}

function addLoadingCircle(group: L.LayerGroup, center: Coordinates): void {
  L.circle(center, { radius: 5000 }).addTo(group)
}

function clearLoadingCircle(group: L.LayerGroup): void {
  group.clearLayers()
}
</script>

<template>
  <LMap
    ref="mapRef"
    :layers="[layer]"
    :groups="['polyline', 'loading']"
    class="map"
    search
    scale
    @ready="handleMapReady"
    @dragend="handleSetCenter"
    @zoomend="(mapZoom: number) => (zoom = mapZoom)"
    @show-location="handleSetCenter"
  >
    <div class="icon-container">
      <v-icon v-if="!fetchingSegments" :icon="mdiAdjust" size="large" />
      <v-icon v-else :icon="mdiSync" class="rotation" size="large" />
    </div>
  </LMap>
</template>

<style scoped>
.map {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  border-radius: 5px;
}

.icon-container {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
  pointer-events: none;
  color: blue;
}

.rotation {
  animation: rotation 4s linear infinite;
}

@keyframes rotation {
  0% {
    transform: rotate(360deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
</style>
