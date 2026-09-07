<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { mdiChevronDown } from '@mdi/js'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import type { FilterType } from '@/components/home/filters/elements/FilterButton.vue'
import BottomSheetRouteFilter from '@/components/home/filters/BottomSheetRouteFilter.vue'
import RouteListBottomSheet from '@/components/home/RouteListBottomSheet.vue'

const routeStore = useRouteStore()
const { nameFilter } = storeToRefs(routeStore)

const bottomSheetOpen = ref<boolean>(false)
const activeBottomSheetType = ref<FilterType>('technical')

const filters: FilterType[] = ['technical', 'risk', 'physical', 'exclude']

function onClick(type: FilterType): void {
  activeBottomSheetType.value = type
  bottomSheetOpen.value = true
}
</script>

<template>
  <v-container class="mobile-header position-absolute d-flex flex-column pointer-events-none">
    <v-theme-provider theme="light">
      <v-text-field
        v-model="nameFilter"
        class="flex-grow-0 pointer-events-auto"
        name="route-search"
        variant="solo-filled"
        rounded="pill"
        hide-details
        :placeholder="$t('home.filters.searchRoutes')"
      />
      <div class="filter-scroll d-flex ga-3 mt-3 mx-n4 px-4 pointer-events-auto">
        <v-sheet
          v-for="filter in filters"
          :key="filter"
          v-ripple
          class="filter-pill px-3 py-2 d-flex align-center ga-1 text-body-medium flex-shrink-0"
          rounded="pill"
          color="surface-variant"
          @click="onClick(filter)"
        >
          <span>{{ $t(`home.filters.${filter}`) }}</span>
          <v-icon :icon="mdiChevronDown" size="18" />
        </v-sheet>
      </div>
    </v-theme-provider>
    <RouteListBottomSheet class="pointer-events-auto" />
    <BottomSheetRouteFilter v-model="bottomSheetOpen" :type="activeBottomSheetType" />
  </v-container>
</template>

<style scoped>
.mobile-header {
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.filter-pill {
  transition: filter 0.15s;
}

.filter-pill:hover {
  filter: brightness(1.1);
}

.filter-pill:active {
  filter: brightness(0.9);
}

.filter-scroll {
  overflow-x: auto;
  scrollbar-width: none;
}

.filter-scroll::-webkit-scrollbar {
  display: none;
}
</style>
