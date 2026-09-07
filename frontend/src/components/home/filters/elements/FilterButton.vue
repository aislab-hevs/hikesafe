<script setup lang="ts">
import { computed, ref } from 'vue'
import { mdiChevronDown } from '@mdi/js'
import type { RouteLevel } from '@/lib/route-choices.ts'
import { type Feature, useRouteStore, type ValueFilterType } from '@/stores/useRouteStore.ts'

export type FilterType = 'technical' | 'risk' | 'physical' | 'exclude'

interface FilterButtonProps {
  type: FilterType
  filters: (RouteLevel | ValueFilterType | Feature)[]
}

const props = defineProps<FilterButtonProps>()
defineOptions({ inheritAttrs: false })

const routeStore = useRouteStore()

const menuOpen = ref<boolean>(false)

const selectedItems = computed<number>(() =>
  props.filters.reduce((sum, filter) => (routeStore.filters[filter] ? sum + 1 : sum), 0),
)

function onClear(): void {
  props.filters.forEach((filter) => routeStore.removeFilter(filter))
}

function onClose(): void {
  menuOpen.value = false
}
</script>

<template>
  <v-badge :model-value="!!selectedItems" color="warning" :content="selectedItems" offset-x="5">
    <v-menu v-model="menuOpen" :close-on-content-click="false">
      <template #activator="{ props }">
        <v-btn
          v-bind="{ ...props, ...$attrs }"
          class="filter-button show-more-button"
          :class="{ expanded: menuOpen, active: menuOpen }"
          :append-icon="mdiChevronDown"
          variant="tonal"
          color="primary"
          spaced="end"
        >
          {{ $t(`home.filters.${type}`) }}
        </v-btn>
      </template>
      <v-card class="pa-3 d-flex flex-column ga-3">
        <slot />
        <v-divider />
        <div class="d-flex align-center ga-3">
          <div class="text-disabled">
            {{ $t('home.filters.routesMatch', routeStore.filteredRoutes.length) }}
          </div>
          <v-btn class="ml-auto" variant="text" size="small" @click="onClear()">
            {{ $t('general.clear') }}
          </v-btn>
          <v-btn color="primary" size="small" @click="onClose()">{{ $t('general.close') }}</v-btn>
        </div>
      </v-card>
    </v-menu>
  </v-badge>
</template>

<style scoped>
button.filter-button:hover {
  color: rgb(var(--v-theme-secondary));
}

button.filter-button.active {
  color: rgb(var(--v-theme-success));
}
</style>
