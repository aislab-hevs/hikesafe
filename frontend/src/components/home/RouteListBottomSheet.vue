<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouteStore } from '@/stores/useRouteStore.ts'
import RouteList from '@/components/home/RouteList.vue'

const routeStore = useRouteStore()

const listOpen = ref<boolean>(false)

watch(() => routeStore.selectedRoute, close)

function onShowPressed(): void {
  listOpen.value = true
}

function close(): void {
  listOpen.value = false
}
</script>

<template>
  <v-card
    class="mt-auto mx-n4 mb-n4 px-4 py-2 d-flex align-center justify-space-between"
    :rounded="false"
  >
    <div>{{ $t('home.filters.routesMatch', routeStore.filteredRoutes.length) }}</div>
    <v-btn variant="text" color="primary" @click="onShowPressed()">{{ $t('home.showList') }}</v-btn>
    <v-bottom-sheet v-model="listOpen" max-height="60%">
      <v-card>
        <RouteList />
      </v-card>
    </v-bottom-sheet>
  </v-card>
</template>

<style scoped></style>
