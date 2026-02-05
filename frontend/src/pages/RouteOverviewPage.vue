<script setup lang="ts">
import { onBeforeMount, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import H2Title from '@/components/general/titles/H2Title.vue'
import RouteDetails from '@/components/route/RouteDetails.vue'
import RouteNotExists from '@/components/route/RouteNotExists.vue'
import RouteOverviewButtons from '@/components/route/RouteOverviewButtons.vue'
import RouteOverview from '@/components/route/RouteOverview.vue'

const routeOverviewStore = useRouteOverviewStore()

const { loading, isIdInvalid, route } = storeToRefs(routeOverviewStore)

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
        <div class="d-flex justify-space-between align-center">
          <v-skeleton-loader class="title-loader" :loading type="text" elevation="0">
            <H2Title>{{ route?.name }}</H2Title>
          </v-skeleton-loader>
          <RouteOverviewButtons />
        </div>
        <RouteDetails :route />
        <RouteOverview />
      </div>
    </div>
  </template>
</template>

<style scoped>
.title-loader {
  width: 25vw;
  background-color: transparent;
  height: 36px;
}

.title-loader > :deep(div) {
  margin-top: 0;
  margin-bottom: 0;
  margin-left: 12px;
}
</style>
