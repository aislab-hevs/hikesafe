<script setup>
import { onWatcherCleanup, reactive, ref, watchEffect } from 'vue'
import { mdiAdjust, mdiSync } from '@mdi/js'
import LMap from '@/components/map/LMap.vue'
import MissionUtils from '@/lib/mission-utils.js'
import MapLayers from '@/lib/map/map-layers.js'
import SwissTopoService from '@/service/SwissTopoService.js'

const selectedSegments = defineModel({ default: [] })
const segments = ref([])
const mapRef = ref()

const mapReady = ref(false)

const fetchingSegments = ref(false)
const zoom = ref(10)
const center = reactive({ lat: 46.198526, lng: 7.3824137 })

watchEffect(() => {
  if (zoom.value >= 12 && !fetchingSegments.value && !segments.value.length && mapReady.value) {
    const controller = new AbortController()
    const getData = async () => {
      if (!mapRef.value) return

      fetchingSegments.value = true
      try {
        const polyLineGroup = mapRef.value.getGroup('polyline')
        const loadingGroup = mapRef.value.getGroup('loading')

        MissionUtils.clearSegments(polyLineGroup, selectedSegments)
        MissionUtils.addLoadingCircle(loadingGroup, center)

        segments.value = await SwissTopoService.fetchAllSegments(
          center.lat,
          center.lng,
          controller.signal,
        )

        MissionUtils.clearLoadingCircle(loadingGroup)
        MissionUtils.addSegments(polyLineGroup, segments, selectedSegments)
      } finally {
        fetchingSegments.value = false
      }
    }

    onWatcherCleanup(() => {
      controller.abort()
    })

    getData()
  }
})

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
