<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useSlots, useTemplateRef, watch } from 'vue'
import L from 'leaflet'
import type { Coordinates } from '@/types/api-types'
import MapUtils from '@/lib/map/map-utils.ts'
import LMap, { type LMapEmits, type LMapExpose, type LMapProps } from '@/components/map/LMap.vue'

export interface MarkerPopupMapModel {
  marker: L.Marker
  popupContainer?: HTMLDivElement | null
  popup?: L.Popup | null
  map?: L.Map | null
  value: any
}

interface MarkerPopupMapProps extends LMapProps {
  markers?: { marker: L.Marker; value: any }[]
  minWidth?: number
  maxWidth?: number
  autoPan?: boolean
  popupHover?: boolean
}

interface MarkerPopupMapEmits extends LMapEmits {
  markerClick: [MarkerPopupMapModel]
}

interface MarkerPopupMapExpose extends LMapExpose {
  getPopup: () => L.Popup | null
  getPopupContainer: () => HTMLDivElement | null
  getMarker: () => L.Marker | undefined | null
  getValue: () => any
  getAllMarkers: () => MarkerPopupMapModel[]
}

const POPUP_CLOSE_ANIMATION_DURATION_MS = 280

const emit = defineEmits<MarkerPopupMapEmits>()
const model = defineModel<MarkerPopupMapModel>()
const props = withDefaults(defineProps<MarkerPopupMapProps>(), {
  scrollWheelZoom: 'center',
  doubleClickZoom: 'center',
  search: false,
  scale: false,
  groups: () => [],
  markers: () => [],
  minWidth: 320,
  maxWidth: 400,
  autoPan: true,
  popupHover: true,
})

const mapRef = useTemplateRef<InstanceType<typeof LMap>>('mapRef')
const mapReady = ref<boolean>(false)

const mapMarkers = ref<MarkerPopupMapModel[]>([])

const popupContainer = ref<HTMLDivElement | null>(null)
const popupInstance = ref<L.Popup | null>(null)

const controlContainer = ref<HTMLDivElement | null>(null)
const controlInstance = ref<L.Control | null>(null)

let timeout: number | undefined = undefined

const slots = useSlots()

const mapProps = computed<LMapProps>(() => {
  return {
    ...(props.mapId !== undefined && { mapId: props.mapId }),
    ...(props.zoom !== undefined && { zoom: props.zoom }),
    ...(props.minZoom !== undefined && { minZoom: props.minZoom }),
    ...(props.maxZoom !== undefined && { maxZoom: props.maxZoom }),
    ...(props.center && { center: props.center }),
    ...(props.layers && { layers: props.layers }),
    ...(props.maxBounds && { maxBounds: props.maxBounds }),
    ...(props.scrollWheelZoom !== undefined && { scrollWheelZoom: props.scrollWheelZoom }),
    ...(props.doubleClickZoom !== undefined && { doubleClickZoom: props.doubleClickZoom }),
    ...(props.search !== undefined && { search: props.search }),
    ...(props.scale !== undefined && { scale: props.scale }),
  }
})

watch([mapReady, () => props.markers], () => {
  if (!mapReady.value) return

  const markers: L.Marker[] = []
  const markerData: MarkerPopupMapModel[] = []

  props.markers.forEach((element) => {
    const { marker, value } = element
    const data: MarkerPopupMapModel = {
      marker,
      popupContainer: popupContainer.value,
      popup: popupInstance.value as L.Popup | null,
      map: mapRef.value?.getMap(),
      value,
    }

    marker.on('click', () => {
      if (model.value?.value.id == data.value.id) return
      model.value = data
      openPopup(marker)
      emit('markerClick', { ...data })
    })

    markers.push(element.marker)
    markerData.push(data)
  })

  const map = mapRef.value!.getMap()!
  map.closePopup()

  const group = mapRef.value!.getGroup('markers')!
  mapMarkers.value = markerData
  group.clearLayers()
  L.featureGroup(markers).addTo(group)
})

watch([mapReady, () => slots.control], () => {
  if (!mapReady.value || !slots.control) return
  const { control, container } = MapUtils.createControl()

  controlContainer.value = container
  controlInstance.value = control

  const map = mapRef.value!.getMap()!
  map.addControl(control)
})

watch(model, () => {
  if (!model.value) return
  openPopup(model.value.marker)
})

onBeforeUnmount(() => {
  clearTimeout(timeout)
  if (mapRef.value) mapRef.value?.getGroup('markers')?.clearLayers()
})

function openPopup(marker: L.Marker) {
  const map = mapRef.value!.getMap()!

  const anchor = marker.options.icon!.options.iconAnchor! as [number, number]
  popupInstance.value!.options.offset = L.point(0, -anchor[1] / 2)
  popupInstance.value!.setLatLng(marker.getLatLng()).openOn(map)

  setTimeout(() => popupInstance.value?.update(), 0)
}

function onReady(map: L.Map | undefined | null): void {
  const { popup, container } = MapUtils.createPopup({
    minWidth: props.minWidth,
    maxWidth: props.maxWidth,
    autoPan: props.autoPan,
  })

  popup.on('remove', () => {
    const current = model.value
    clearTimeout(timeout)

    // Popups have a 280ms long closing animation after the event is triggered
    timeout = setTimeout(() => {
      if (model.value === current && !popup.isOpen()) model.value = undefined
    }, POPUP_CLOSE_ANIMATION_DURATION_MS)
  })

  popupInstance.value = popup
  popupContainer.value = container
  mapReady.value = true

  emit('ready', map)
}

defineExpose<MarkerPopupMapExpose>({
  getMap: () => mapRef.value?.getMap(),
  getGroup: (name: string) => mapRef.value?.getGroup(name),
  getPopup: () => (popupInstance.value ? (popupInstance.value as L.Popup) : null),
  getPopupContainer: () => popupContainer.value,
  getMarker: () => model.value?.marker,
  getValue: () => model.value?.value,
  getAllMarkers: () => mapMarkers.value as MarkerPopupMapModel[],
})
</script>

<template>
  <LMap
    ref="mapRef"
    v-bind="mapProps"
    :class="{ hover: popupHover }"
    :groups="['markers', ...(groups ?? [])]"
    @ready="onReady"
    @removed="(args: L.Map | undefined | null) => $emit('removed', args)"
    @zoomend="(args: number) => $emit('zoomend', args)"
    @dragend="(args: L.LatLng) => $emit('dragend', args)"
    @showLocation="(args: Coordinates) => $emit('showLocation', args)"
  >
    <template #default>
      <slot name="default" />
      <Teleport v-if="popupContainer" :to="popupContainer">
        <slot
          name="popup"
          v-if="model"
          :selected="model.value"
          :marker="model.marker"
          :popup="popupInstance"
        />
      </Teleport>
      <Teleport v-if="controlContainer" :to="controlContainer">
        <slot name="control" :control="controlInstance" />
      </Teleport>
    </template>
  </LMap>
</template>

<style scoped>
.hover :deep(.leaflet-popup:hover) {
  cursor: pointer;
}

.hover :deep(.leaflet-popup:hover .leaflet-popup-content-wrapper),
.hover :deep(.leaflet-popup:hover .leaflet-popup-tip) {
  background-color: #f4f4f4;
}

:deep(.leaflet-popup-content) {
  pointer-events: auto;
}
</style>
