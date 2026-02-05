<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { mdiChevronUp } from '@mdi/js'
import RouteParser from '@/lib/export/route-parser.ts'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'

const routeOverviewStore = useRouteOverviewStore()

const { route } = storeToRefs(routeOverviewStore)
</script>

<template>
  <div class="d-flex justify-end ga-3">
    <v-menu>
      <template #activator="{ props, isActive }">
        <v-btn
          v-bind="props"
          class="show-more-button"
          :class="{ expanded: isActive }"
          color="secondary"
          :append-icon="mdiChevronUp"
        >
          {{ $t('general.download') }}
        </v-btn>
      </template>
      <v-list>
        <v-list-item
          :title="$t('general.downloadItem', { item: 'KML' })"
          @click="RouteParser.toKml(route!)"
        />
        <v-list-item
          :title="$t('general.downloadItem', { item: 'GPX' })"
          @click="RouteParser.toGpx(route!)"
        />
      </v-list>
    </v-menu>
    <v-btn color="primary" @click="routeOverviewStore.saveRoute()">{{ $t('general.save') }}</v-btn>
  </div>
</template>

<style scoped></style>
