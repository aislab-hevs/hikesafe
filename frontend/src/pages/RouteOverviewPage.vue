<script setup lang="ts">
import { onBeforeMount, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RouteDetails from '@/components/route/RouteDetails.vue'
import RouteNotExists from '@/components/route/RouteNotExists.vue'
import RouteOverview from '@/components/route/RouteOverview.vue'
import RouteRating from '@/components/route/rating/RouteRating.vue'
import RouteTitle from '@/components/route/RouteTitle.vue'

const routeOverviewStore = useRouteOverviewStore()
const { isIdInvalid, route } = storeToRefs(routeOverviewStore)

onBeforeMount(() => routeOverviewStore.loadRoute())
onUnmounted(() => {
  routeOverviewStore.$reset()
  routeOverviewStore.$dispose()
})
</script>

<template>
  <RouteNotExists v-if="isIdInvalid" />
  <template v-else>
    <div class="ma-3">
      <div class="d-flex flex-column ga-3">
        <RouteTitle />
        <RouteDetails :route />
        <RouteOverview />
        <RouteRating />
      </div>
    </div>
  </template>
</template>

<style scoped></style>
