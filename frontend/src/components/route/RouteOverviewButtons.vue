<script setup lang="ts">
import { useDisplay } from 'vuetify/framework'
import { storeToRefs } from 'pinia'
import { mdiBookmarkOutline, mdiChevronDown, mdiContentSave } from '@mdi/js'
import RouteParser from '@/lib/export/route-parser.ts'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'

const routeOverviewStore = useRouteOverviewStore()
const { mdAndUp } = useDisplay()

const { route } = storeToRefs(routeOverviewStore)
</script>

<template>
  <div class="d-flex justify-end ga-3">
    <v-menu>
      <template #activator="{ props, isActive }">
        <v-btn
          v-if="mdAndUp"
          v-bind="props"
          class="show-more-button"
          :class="{ expanded: isActive }"
          color="secondary"
          :prepend-icon="mdiContentSave"
          :append-icon="mdiChevronDown"
        >
          {{ $t('general.download') }}
        </v-btn>
        <v-icon-btn v-else v-bind="props" color="secondary" :icon="mdiContentSave" rounded="lg" />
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
    <v-btn
      v-if="mdAndUp"
      color="primary"
      :prepend-icon="mdiBookmarkOutline"
      @click="routeOverviewStore.saveRoute()"
    >
      {{ $t('general.save') }}
    </v-btn>
    <v-icon-btn
      v-else
      color="primary"
      :icon="mdiBookmarkOutline"
      rounded="lg"
      @click="routeOverviewStore.saveRoute()"
    />
  </div>
</template>

<style scoped></style>
