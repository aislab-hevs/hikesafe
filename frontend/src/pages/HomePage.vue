<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { mdiFilter, mdiFormatListBulleted, mdiMap } from '@mdi/js'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import RouteFilter from '@/components/home/RouteFilter.vue'
import RouteList from '@/components/home/RouteList.vue'
import RouteMap from '@/components/home/RouteMap.vue'

const routeStore = useRouteStore()
routeStore.clearFilter()

const topbarRef = useTemplateRef<HTMLDivElement>('topbarRef')
const showMap = ref<boolean>(true)
</script>

<template>
  <div class="d-flex flex-grow-1 ma-3 ga-3">
    <RouteFilter class="content-height" />
    <v-card elevation="2" class="top-bar flex-grow-1 content-height">
      <div ref="topbarRef" class="d-flex justify-space-between align-center mr-3 mb-2">
        <div class="d-flex ga-3">
          <v-btn color="#6c757d" :prepend-icon="mdiFilter" @click="routeStore.toggleFilters()">
            {{ $t('general.filter') }}
          </v-btn>
          <v-btn
            color="#6c757d"
            :prepend-icon="showMap ? mdiFormatListBulleted : mdiMap"
            @click="showMap = !showMap"
          >
            {{ $t(showMap ? 'general.list' : 'general.map') }}
          </v-btn>
        </div>
        <strong>{{ $t('home.results', { count: routeStore.filteredRoutes.length }) }}</strong>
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

.content-height {
  height: calc(100vh - 64px - 24px);
}

button {
  padding-top: 4px;
  padding-bottom: 4px;
}
</style>
