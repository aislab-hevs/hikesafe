<script setup lang="js">
import { markRaw, onBeforeUnmount, onMounted } from 'vue'
import L from 'leaflet'
import { GeoSearchControl } from 'leaflet-geosearch'
import { GeoAdminProvider } from '@/lib/geo-admin-provider.js'

const emit = defineEmits(['ready', 'zoomend', 'dragend', 'showLocation'])
const props = defineProps({
  mapId: { type: String, default: 'map' },
  zoom: { type: Number, default: 10 },
  minZoom: { type: Number, default: 9 },
  maxZoom: { type: Number, default: null },
  center: { type: Array, default: () => [46.198526, 7.3824137] },
  layers: { type: Array, default: null, required: true },
  maxBounds: {
    type: Array,
    default: () => [
      [45.77327047688937, 5.762430875893345],
      [47.98624517426206, 10.646740760594106],
    ],
  },
  scrollWheelZoom: { type: String, default: 'center' },
  doubleClickZoom: { type: String, default: 'center' },
  search: { type: Boolean, default: false },
  scale: { type: Boolean, default: false },
  groups: { type: Array, default: () => [] },
})

const map = markRaw({})
const mapGroups = markRaw({})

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
    mapGroups[group] = L.layerGroup().addTo(map.value)
  })

  if (props.maxBounds) {
    map.value.setMaxBounds(props.maxBounds)
  }

  if (props.search) {
    const searchControl = new GeoSearchControl({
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

  addEvents()
  emit('ready', map.value)
})

const addEvents = () => {
  // Propage leaflet events to Vue events.
  map.value.on('zoomend', (event) => {
    emit('zoomend', event.target.getZoom())
  })

  map.value.on('dragend', (event) => {
    emit('dragend', event.target.getCenter())
  })

  if (props.search) {
    map.value.on('geosearch/showlocation', (event) => {
      emit('showLocation', { lat: event.location.y, lng: event.location.x })
    })
  }
}

const getMap = () => {
  return map.value
}

const getGroup = (name) => {
  return mapGroups[name]
}

onBeforeUnmount(() => {
  map.value.off()
  map.value.remove()
})

defineExpose({ getMap, getGroup })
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
