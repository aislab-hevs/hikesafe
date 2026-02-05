<script setup lang="ts">
import { useRouteStore } from '@/stores/useRouteStore.ts'
import RouteCard from '@/components/route/RouteCard.vue'

// Component uses the filtered routes from the store
const routeStore = useRouteStore()
</script>

<template>
  <div class="d-flex ga-3 flex-column pr-2 pb-1">
    <RouteCard v-for="route in routeStore.filteredRoutes" :key="route.id" :route="route" />
  </div>
</template>

<style scoped></style>
