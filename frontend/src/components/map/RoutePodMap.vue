<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import L from 'leaflet'
import type { Coordinates, Pod, Segment } from '@/types/api-types'
import MapMarkers from '@/lib/map/map-markers.ts'
import MapUtils from '@/lib/map/map-utils.ts'
import type { LMapExpose } from '@/components/map/LMap.vue'
import PodPopup from '@/components/pod/PodPopup.vue'
import PodDialog from '@/components/pod/dialog/PodDialog.vue'
import MarkerPopupMap, { type MarkerPopupMapModel } from '@/components/map/MarkerPopupMap.vue'

interface RoutePodMapProps {
  route?: Coordinates[]
  segments?: Segment[]
  pods?: Pod[]
  groups?: string[]
  usePrivateImage?: boolean
  loading?: boolean
  routeMarkers?: boolean
  showPodDialogNavigationButtons?: boolean
}

interface RoutePodMapEmits {
  next: []
  previous: []
}

const props = withDefaults(defineProps<RoutePodMapProps>(), {
  route: () => [],
  segments: () => [],
  pods: () => [],
  groups: () => [],
  usePrivateImage: false,
  routeMarkers: false,
  showPodDialogNavigationButtons: false,
})
defineEmits<RoutePodMapEmits>()
const selectedPod = defineModel<Pod | null>()

const mapRef = useTemplateRef<InstanceType<typeof MarkerPopupMap>>('mapRef')
const selectedMapMarker = ref<MarkerPopupMapModel>()
const open = ref<boolean>(false)

const markers = computed<{ marker: L.Marker; value: any }[]>(() =>
  props.pods.map((pod: Pod) => {
    const level = pod?.technicalLevel
    const marker = L.marker(L.latLng(pod.location.lat, pod.location.lng), {
      icon: MapMarkers.pod(level),
    })

    return { marker, value: pod }
  }),
)

watch([mapRef, () => props.route, () => props.segments], () => {
  const map = mapRef.value?.getMap()
  if (!map) return

  const group: L.LayerGroup | undefined = mapRef.value?.getGroup('route')
  if (!group) return

  let coordinates: Coordinates[][] = props.segments.map((segment: Segment) =>
    segment.coordinates.map((coord: [number, number]) => ({ lat: coord[0], lng: coord[1] })),
  )

  if (coordinates.length == 0) {
    if (props.route.length > 0) coordinates = [props.route]
    else return
  }
  if (coordinates.length == 0) return

  group.clearLayers()
  const centerPoints: L.LatLng[] = coordinates.map((coordinate) =>
    MapUtils.drawLine(coordinate, map, group, { markers: props.routeMarkers })!,
  )
  const bounds: L.LatLngBounds = new L.LatLngBounds(centerPoints)
  map.setView(bounds.getCenter(), 14)
})

watch(selectedMapMarker, () => {
  if (!selectedMapMarker.value) selectedPod.value = null
  else selectedPod.value = selectedMapMarker.value.value as Pod
})

watch(selectedPod, () => {
  if (mapRef.value == null) return
  const mapMarkers = mapRef.value.getAllMarkers()
  const currentMarker = mapMarkers.find((marker) => marker.value.id === selectedPod.value?.id)
  if (currentMarker) {
    selectedMapMarker.value = currentMarker
    centerMarker(currentMarker.map!, currentMarker.marker)
  }
})

function centerMarker(map: L.Map, marker: L.Marker): void {
  const point = map.project(marker.getLatLng())
  point.y -= 273 / 2 // The popup has the size 273
  map.panTo(map.unproject(point), { animate: true })
}

defineExpose<LMapExpose>({
  getMap: () => mapRef.value?.getMap(),
  getGroup: (name: string) => mapRef.value?.getGroup(name),
})
</script>

<template>
  <v-skeleton-loader v-if="loading" class="map" />
  <MarkerPopupMap
    v-else
    ref="mapRef"
    v-model="selectedMapMarker"
    :autoPan="false"
    :groups="[...groups, 'route']"
    :markers
    :minWidth="50"
    class="map"
  >
    <template #default>
      <PodDialog
        v-model="open"
        :pod="selectedPod"
        :usePrivateImage
        :show-navigation-buttons="showPodDialogNavigationButtons"
        :all-pods="pods"
        @next="$emit('next')"
        @previous="$emit('previous')"
      />
    </template>
    <template #popup>
      <PodPopup :pod="selectedPod" :usePrivateImage @click="() => (open = true)" />
    </template>
  </MarkerPopupMap>
</template>

<style scoped>
.map {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  border-radius: 5px;
}
</style>
