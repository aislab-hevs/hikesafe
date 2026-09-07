<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { mdiChevronLeft, mdiChevronRight } from '@mdi/js'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'

const routeOverviewStore = useRouteOverviewStore()
const { selectedPod } = storeToRefs(routeOverviewStore)
</script>

<template>
  <div class="d-flex ga-3 justify-center align-center pod-selector">
    <v-icon-btn
      :icon="mdiChevronLeft"
      variant="text"
      color="primary"
      @click="routeOverviewStore.previousPod()"
    />
    <span class="pod-selector-number-field">
      <span class="mx-2">{{ $t('general.number') }}</span>
      <span v-if="selectedPod">{{ selectedPod.id }}</span>
      <span v-else>-</span>
    </span>
    <v-icon-btn
      :icon="mdiChevronRight"
      variant="text"
      color="primary"
      @click="routeOverviewStore.nextPod()"
    />
  </div>
</template>

<style scoped>
.pod-selector-number-field {
  width: 10ch;
  text-align: center;
}

@media (max-width: 840px) {
  .pod-selector {
    gap: 0;
  }
}
</style>
