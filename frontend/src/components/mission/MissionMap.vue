<script setup>
import { onWatcherCleanup, reactive, ref, watch, watchEffect } from 'vue'
import { mdiAdjust, mdiSync } from '@mdi/js'
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import SwissTopoService from '@/service/SwissTopoService.js'
import { useSegmentStore } from '@/stores/useSegmentStore.js'

const props = defineProps({
  showSelectedOnly: { type: Boolean, default: false },
  mission: { type: Object },
})

const mapRef = ref()
const mapReady = ref(false)
const zoom = ref(10)
const center = reactive({ lat: 46.198526, lng: 7.3824137 })

const fetchingSegments = ref(false)
const segments = ref([])

const segmentStore = useSegmentStore()

// Gets the segment data from SwissTopo, once the map is ready and the user has zoomed in
watchEffect(() => {
  if (zoom.value >= 12 && !fetchingSegments.value && !segments.value.length && mapReady.value) {
    const controller = new AbortController()
    const getData = async () => {
      if (!mapRef.value) return

      fetchingSegments.value = true
      try {
        const polyLineGroup = mapRef.value.getGroup('polyline')
        const loadingGroup = mapRef.value.getGroup('loading')

        segmentStore.clearSegments(polyLineGroup)
        segmentStore.addLoadingCircle(loadingGroup, center)

        // Save the segments in a ref, they are added to the map in another watcher
        segments.value = await SwissTopoService.fetchAllSegments(
          center.lat,
          center.lng,
          controller.signal,
        )

        segmentStore.clearLoadingCircle(loadingGroup)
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

// Watcher for the segments and showSelectedOnly prop
// This was seperated from the watchEffect, to prevent unnecessary API calls
watch([segments, () => props.showSelectedOnly], () => {
  if (!segments.value.length) return

  const polyLineGroup = mapRef.value.getGroup('polyline')
  const selectedIds = segmentStore.selectedSegments.map((segment) => segment.id)
  const segmentsToShow = props.showSelectedOnly
    ? segments.value.filter((segment) => selectedIds.includes(segment.id))
    : segments.value

  segmentStore.clearSegments(polyLineGroup)
  segmentStore.addSegments(polyLineGroup, segmentsToShow)
})

// Load mission data
const unwatch = watch(
  () => props.mission,
  () => {
    if (!mapReady.value) return
    const map = mapRef.value.getMap()
    const polyLineGroup = mapRef.value.getGroup('polyline')

    const missionCenter = segmentStore.addSelectedSegments(polyLineGroup)
    center.lat = missionCenter.lat
    center.lng = missionCenter.lng
    map.flyTo(missionCenter, 14, { animate: false })

    unwatch()
  },
)

const handleMapReady = (map) => {
  zoom.value = map.getZoom()
  handleSetCenter(map.getCenter())
  mapReady.value = true
}

const handleSetCenter = (mapCenter) => {
  center.lat = mapCenter.lat
  center.lng = mapCenter.lng
  segments.value = []
}
</script>

<template>
  <LMap
    ref="mapRef"
    :layers="[MapLayers.swissTopoNoColor]"
    :groups="['polyline', 'loading']"
    class="map"
    search
    scale
    @ready="handleMapReady"
    @dragend="handleSetCenter"
    @zoomend="(mapZoom) => (zoom = mapZoom)"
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
