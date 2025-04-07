<script setup>
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map-layers.js'
import * as L from 'leaflet'

const ready = (map) => {
  const baseMaps = {
    OpenStreetMap: MapLayers.openStreetMap,
    OpenTopoMap: MapLayers.openTopoMap,
    SwissTopo: MapLayers.swissTopo,
  }

  L.control.layers(baseMaps).addTo(map)
}
</script>

<template>
  <div id="root">
    <LMap
      :layers="[MapLayers.swissTopo, MapLayers.openTopoMap, MapLayers.openStreetMap]"
      :center="[46.198526, 7.3824137]"
      :max-bounds="[
        [45.77327047688937, 5.762430875893345],
        [47.98624517426206, 10.646740760594106],
      ]"
      :min-zoom="9"
      search
      class="map"
      @ready="ready"
    />
  </div>
</template>

<style scoped>
#root {
  margin: 1rem;
}

:deep(.map) {
  height: 800px;
  margin-bottom: 1rem;
  width: 100%;
  z-index: 1;
}
</style>
