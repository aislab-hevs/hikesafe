<script setup>
import { computed, onBeforeMount, ref } from 'vue'
import { mdiFilter, mdiFormatListBulleted, mdiMap } from '@mdi/js'
import RouteMap from '@/components/home/RouteMap.vue'
import RouteFilter from '@/components/home/RouteFilter.vue'
import { useRouteStore } from '@/stores/useRouteStore.js'
import useAppbar from '@/composables/useAppbar.js'
import RouteList from '@/components/home/RouteList.vue'

const { appbarRef } = useAppbar()
const routeStore = useRouteStore()
const topbarRef = ref()
const showMap = ref(true)

const height = computed(() => `calc(100vh - ${appbarRef.value.height}px - 24px)`)

onBeforeMount(() => routeStore.clearFilter())
</script>

<template>
  <div class="d-flex flex-grow-1 ma-3 ga-3">
    <RouteFilter :style="{ height }" />
    <v-card elevation="2" class="top-bar flex-grow-1" :style="{ height }">
      <div
        class="d-flex justify-space-between align-center mr-3"
        style="margin-bottom: 8px"
        ref="topbarRef"
      >
        <div class="d-flex ga-3">
          <v-btn color="#6c757d" :prepend-icon="mdiFilter" @click="routeStore.toggleFilters()">
            Filter
          </v-btn>
          <v-btn
            color="#6c757d"
            :prepend-icon="showMap ? mdiFormatListBulleted : mdiMap"
            @click="showMap = !showMap"
          >
            {{ showMap ? 'List' : 'Map' }}
          </v-btn>
        </div>
        <strong>Results: {{ routeStore.filteredRoutes.length }}</strong>
      </div>
      <div
        v-if="topbarRef"
        :style="{ height: `calc(100% - ${topbarRef.offsetHeight}px - 8px)` }"
        :class="{ 'overflow-y-scroll': !showMap }"
      >
        <RouteMap v-if="showMap" class="map" />
        <RouteList v-else />
      </div>
    </v-card>
  </div>
</template>

<style scoped>
.map {
  height: 100%;
  width: 100%;
  border-radius: 5px;
}

.top-bar {
  padding: 8px;
}

button {
  padding-top: 4px;
  padding-bottom: 4px;
}
</style>
