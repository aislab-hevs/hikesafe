<script setup lang="ts">
import { onUnmounted } from 'vue'
import { useDisplay } from 'vuetify'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import HomeMobileOverlay from '@/components/home/HomeMobileOverlay.vue'
import RouteMap from '@/components/map/RouteMap.vue'
import RouteList from '@/components/home/RouteList.vue'
import RouteFilters from '@/components/home/filters/RouteFilters.vue'

const routeStore = useRouteStore()
const { mdAndUp } = useDisplay()

routeStore.clearFilter()
routeStore.loadRoutes()

onUnmounted(() => routeStore.setSelectedRoute(null))
</script>

<template>
  <template v-if="mdAndUp">
    <div class="home-page d-flex flex-column ma-3 ga-3">
      <RouteFilters />
      <div class="content-row d-flex flex-1-1-0 ga-3">
        <RouteList class="w-25" />
        <v-card elevation="2" class="pa-2 flex-grow-1">
          <RouteMap class="h-100 w-100 map" />
        </v-card>
      </div>
    </div>
  </template>
  <template v-else>
    <div class="h-100 w-100 position-relative">
      <RouteMap class="mobile-map" />
      <HomeMobileOverlay />
    </div>
  </template>
</template>

<style scoped>
.map {
  border-radius: 5px;
}

:global(.mobile-map .leaflet-top) {
  margin-top: 104px;
  margin-left: 8px;
  margin-right: 8px;
}

:global(.mobile-map .leaflet-bottom) {
  margin-bottom: 52px;
}

.home-page {
  /* -24px is the content margin */
  height: calc(100dvh - 24px - var(--v-layout-top, 0px));
}

.content-row {
  min-height: 0;
}
</style>
