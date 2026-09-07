<script setup lang="ts">
import { markRaw, onBeforeUnmount, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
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

const { t, locale } = useI18n()

const map = markRaw<{ value?: L.Map }>({})
const mapGroups = markRaw<{ [key: string]: L.LayerGroup }>({})

onMounted(() => {
  map.value = L.map(props.mapId, {
    zoom: props.zoom,
    layers: props.layers,
    ...(props.minZoom && { minZoom: props.minZoom }),
    ...(props.maxZoom && { maxZoom: props.maxZoom }),
    ...(props.center && { center: props.center }),
    ...(props.maxBounds && { maxBoundsViscosity: 1 }),
    scrollWheelZoom: props.scrollWheelZoom,
    doubleClickZoom: props.doubleClickZoom,
  })

  props.groups.forEach((group) => {
    mapGroups[group] = L.layerGroup().addTo(map.value!)
  })

  if (props.maxBounds) map.value.setMaxBounds(props.maxBounds)
  if (props.search) addSearchControl(map.value)

  if (props.scale) {
    L.control.scale({ imperial: false, maxWidth: 200, position: 'topright' }).addTo(map.value)
  }

  const findLayer = (id: string) => props.layers.find((layer) => layer.options.id == id)

  L.control
    .layers({
      OpenStreetMap: findLayer(MapLayers.OpenStreetMapId) ?? MapLayers.getOpenStreetMap(),
      OpenTopoMap: findLayer(MapLayers.OpenTopoMapId) ?? MapLayers.getOpenTopoMap(),
      SwissTopo: findLayer(MapLayers.SwissTopoId) ?? MapLayers.getSwissTopo(),
    })
    .addTo(map.value)

  addEvents()
  emit('ready', map.value)
})

function addSearchControl(map: L.Map) {
  const searchControl: L.Control = GeoSearchControl({
    provider: new GeoAdminProvider(),
    style: 'bar',
    showMarker: false,
    showPopup: false,
    keepResults: false,
    autoClose: true,
    searchLabel: t('general.search'),
    zoomLevel: 13,
  })
  map.addControl(searchControl)

  watch(locale, () => {
    const input = map
      .getContainer()
      .querySelector<HTMLInputElement>('.leaflet-control-geosearch.leaflet-geosearch-bar input')
    if (input) input.placeholder = t('general.search')
  })
}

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
  emit('removed', map.value)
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
