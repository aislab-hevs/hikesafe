<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { mdiStar } from '@mdi/js'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'

const routeOverviewStore = useRouteOverviewStore()
const { route } = storeToRefs(routeOverviewStore)
</script>

<template>
  <v-chip>
    <template #prepend>
      <v-icon :icon="mdiStar" color="amber-darken-1" />
    </template>
    <template #default>
      <div v-if="routeOverviewStore.rating" class="mx-2">
        {{ routeOverviewStore.rating.toFixed(1) }}
      </div>
      <div v-else class="text-disabled ml-2">{{ $t('routeOverview.rating.reviewsCount', 0) }}</div>
    </template>
    <template #append v-if="route?.ratings?.length">
      <div class="text-disabled">
        ({{ $t('routeOverview.rating.reviewsCount', route.ratings.length || 0) }})
      </div>
    </template>
  </v-chip>
</template>

<style scoped></style>
