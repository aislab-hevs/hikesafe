<script setup lang="ts">
import { markRaw, onBeforeUnmount, onMounted } from 'vue'
import L, { type LeafletEvent } from 'leaflet'
import { GeoSearchControl } from 'leaflet-geosearch'
import { GeoAdminProvider, type ShowLocationEvent } from '@/lib/geo-admin-provider'
import MapLayers from '@/lib/map/map-layers'
import type { Coordinates } from '@/types/api-types'

export interface LMapProps {
  mapId?: string
  zoom?: number
  minZoom?: number
  maxZoom?: number
  center?: [number, number]
  layers?: L.TileLayer[]
  maxBounds?: [[number, number], [number, number]]
  scrollWheelZoom?: boolean | 'center'
  doubleClickZoom?: boolean | 'center'
  search?: boolean
  scale?: boolean
  groups?: string[]
}

export interface LMapEmits {
  ready: [L.Map | undefined | null]
  removed: [L.Map | undefined | null]
  zoomend: [number]
  dragend: [L.LatLng]
  showLocation: [Coordinates]
}

export interface LMapExpose {
  getMap: () => L.Map | undefined
  getGroup: (name: string) => L.LayerGroup | undefined
}

const emit = defineEmits<LMapEmits>()
const props = withDefaults(defineProps<LMapProps>(), {
  mapId: 'map',
  zoom: 10,
  minZoom: 9,
  center: () => [46.198526, 7.3824137],
  layers: () => [MapLayers.getSwissTopo()],
  maxBounds: () => [
    [45.77327047688937, 5.762430875893345],
    [47.98624517426206, 10.646740760594106],
  ],
  scrollWheelZoom: 'center',
  doubleClickZoom: 'center',
  search: false,
  scale: false,
  groups: () => [],
})

const map = markRaw<{ value?: L.Map }>({})
const mapGroups = markRaw<{ [key: string]: L.LayerGroup }>({})

onMounted(() => {
  map.value = L.map(props.mapId, {
    zoom: props.zoom,
    ...(props.minZoom && { minZoom: props.minZoom }),
    ...(props.maxZoom && { maxZoom: props.maxZoom }),
    ...(props.center && { center: props.center }),
    ...(props.layers && { layers: props.layers }),
    ...(props.maxBounds && { maxBoundsViscosity: 1 }),
    scrollWheelZoom: props.scrollWheelZoom,
    doubleClickZoom: props.doubleClickZoom,
  })

  props.groups.forEach((group) => {
    mapGroups[group] = L.layerGroup().addTo(map.value!)
  })

  if (props.maxBounds) {
    map.value.setMaxBounds(props.maxBounds)
  }

  if (props.search) {
    const searchControl: L.Control = GeoSearchControl({
      provider: new GeoAdminProvider(),
      style: 'bar',
      showMarker: false,
      showPopup: false,
      keepResults: false,
      autoClose: true,
      searchLabel: 'Search',
      zoomLevel: 13,
    })

    map.value.addControl(searchControl)
  }

  if (props.scale) {
    L.control.scale({ imperial: false, maxWidth: 200, position: 'topright' }).addTo(map.value)
  }

  L.control
    .layers({
      OpenStreetMap: MapLayers.getOpenStreetMap(),
      OpenTopoMap: MapLayers.getOpenTopoMap(),
      SwissTopo: MapLayers.getSwissTopo(),
    })
    .addTo(map.value)

  addEvents()
  emit('ready', map.value)
})

onBeforeUnmount(() => emit('removed', map.value))

function addEvents(): void {
  // Propagate leaflet events to Vue events.
  map.value!.on('zoomend', (event: LeafletEvent) => {
    emit('zoomend', event.target.getZoom())
  })

  map.value!.on('dragend', (event) => {
    emit('dragend', event.target.getCenter())
  })

  if (props.search) {
    map.value!.on('geosearch/showlocation', (event: LeafletEvent) => {
      emit('showLocation', {
        lat: (event as ShowLocationEvent).location.y,
        lng: (event as ShowLocationEvent).location.x,
      })
    })
  }
}

function getMap(): L.Map | undefined {
  return map.value
}

function getGroup(name: string): L.LayerGroup | undefined {
  return mapGroups[name]
}

onBeforeUnmount(() => {
  map.value?.off()
  map.value?.remove()
})

defineExpose<LMapExpose>({ getMap, getGroup })
</script>

<template>
  <div :id="mapId" class="default">
    <slot></slot>
  </div>
</template>

<style scoped>
:deep(.leaflet-geosearch-bar > form > input) {
  color: black;
}

:deep(.leaflet-geosearch-bar > form > .results.active) {
  color: black;
}

.default {
  height: 100%;
  width: 100%;
}
</style>
