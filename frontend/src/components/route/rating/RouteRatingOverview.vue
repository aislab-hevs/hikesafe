<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useDisplay } from 'vuetify'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RouteRatingStars from '@/components/route/rating/RouteRatingStars.vue'

interface RatingCount {
  [key: number]: number
}

const routeOverviewStore = useRouteOverviewStore()
const { route, loading } = storeToRefs(routeOverviewStore)
const { mdAndUp } = useDisplay()

const ratingCount = computed<RatingCount>(() => {
  const count: RatingCount = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }

  route.value?.ratings?.forEach((rating) => {
    count[rating.rating]! += 1
  })

  return count
})

function getRatingProportion(count: number): number {
  if (!route.value?.ratings) return 0
  return (count / route.value?.ratings.length) * 100
}
</script>

<template>
  <v-card class="px-2 pa-md-3 d-flex d-md-block ga-5" elevation="0" :border="mdAndUp">
    <div
      class="d-flex flex-column justify-center align-center justify-md-start align-md-stretch ga-1"
    >
      <div v-if="routeOverviewStore.rating || loading" class="d-flex align-end">
        <div v-if="routeOverviewStore.rating" class="text-display-small font-weight-bold">
          {{ routeOverviewStore.rating.toFixed(1) }}
        </div>
        <v-skeleton-loader v-else class="rating-skeleton" type="avatar" height="44px" />
        <template v-if="mdAndUp">
          <div class="ml-2 mr-1 text-disabled">/</div>
          <div class="text-disabled">5</div>
        </template>
      </div>
      <v-skeleton-loader class="rating-skeleton" :loading type="text" height="28px">
        <RouteRatingStars
          v-bind="mdAndUp ? { size: '24px', spacing: '4px' } : {}"
          :model-value="routeOverviewStore.rating"
        />
      </v-skeleton-loader>
      <v-skeleton-loader class="rating-skeleton" :loading type="text" width="50%" height="20px">
        <div class="text-body-medium text-disabled">
          {{
            $t(
              `routeOverview.rating.${mdAndUp ? 'basedOnReviews' : 'reviewsCount'}`,
              route?.ratings?.length ?? 0,
            )
          }}
        </div>
      </v-skeleton-loader>
    </div>
    <div v-if="loading" class="mt-2 d-flex flex-column-reverse ga-1 flex-grow-1">
      <div v-for="index in 5" :key="index" class="d-flex align-center ga-3 text-disabled">
        <div>{{ index }}</div>
        <v-skeleton-loader class="rating-skeleton w-100" type="text" />
      </div>
    </div>
    <div v-else class="mt-2 d-flex flex-column-reverse ga-0 ga-md-1 flex-grow-1">
      <div
        v-for="(count, stars) in ratingCount"
        :key="stars"
        class="d-flex justify-space-between align-center ga-3 text-disabled"
      >
        <div>{{ stars }}</div>
        <v-progress-linear
          :model-value="getRatingProportion(count)"
          color="amber-darken-1"
          bg-color="on-surface"
          rounded
          height="6"
        />
        <div>{{ count }}</div>
      </div>
    </div>
  </v-card>
</template>

<style scoped>
.rating-skeleton :deep(.v-skeleton-loader__bone) {
  margin: 0;
}
</style>
