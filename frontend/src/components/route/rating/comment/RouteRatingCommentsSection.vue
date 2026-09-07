<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import dayjs from 'dayjs'
import { useDisplay } from 'vuetify'
import type { Rating } from '@/types/api-types'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RouteRatingComment from '@/components/route/rating/comment/RouteRatingComment.vue'
import RouteRatingCommentLoader from '@/components/route/rating/comment/RouteRatingCommentLoader.vue'

type RatingSort = 'newest' | 'highest' | 'lowest'

const routeOverviewStore = useRouteOverviewStore()
const { route, loading } = storeToRefs(routeOverviewStore)
const { mdAndUp } = useDisplay()

const sort = ref<RatingSort>('newest')

const size = computed<'small' | 'default'>(() => (mdAndUp.value ? 'small' : 'default'))

const sortedRatings = computed<Rating[]>(() => {
  const ratings = [...(route.value?.ratings ?? [])]
  const userRatingIndex: number = routeOverviewStore.getUserRatingIndex()

  if (userRatingIndex != -1) ratings.splice(userRatingIndex, 1)

  switch (sort.value) {
    case 'highest':
      return ratings.sort((a, b) => b.rating - a.rating)
    case 'lowest':
      return ratings.sort((a, b) => a.rating - b.rating)
    default:
      return ratings.sort((a, b) => dayjs(b.date).valueOf() - dayjs(a.date).valueOf())
  }
})
</script>

<template>
  <div v-if="route?.ratings?.length || loading">
    <div class="d-flex justify-space-between align-center">
      <v-skeleton-loader v-if="mdAndUp" class="no-margin-loader" :loading type="text" width="30%">
        <div class="text-disabled text-body-medium">
          {{ $t('routeOverview.rating.reviewsFromOthers', sortedRatings.length ?? 0) }}
        </div>
      </v-skeleton-loader>
      <v-chip-group v-model="sort" color="primary" variant="tonal" mandatory>
        <v-chip value="newest" :size>{{ $t('routeOverview.rating.newest') }}</v-chip>
        <v-chip value="highest" :size>{{ $t('routeOverview.rating.highest') }}</v-chip>
        <v-chip value="lowest" :size>{{ $t('routeOverview.rating.lowest') }}</v-chip>
      </v-chip-group>
    </div>
    <v-divider class="mt-1 mt-md-0" />
    <template v-if="!loading">
      <template v-for="rating in sortedRatings" :key="rating.id">
        <RouteRatingComment class="pa-2 pa-md-4" :rating />
        <v-divider />
      </template>
    </template>
    <template v-else>
      <RouteRatingCommentLoader v-for="index in 3" :key="index" />
    </template>
  </div>
  <div v-else>
    <v-divider />
    <div class="d-flex flex-column align-center ga-1 ma-6">
      <div>{{ $t('routeOverview.rating.noReviewsYet') }}</div>
      <div class="text-disabled text-body-medium">{{ $t('routeOverview.rating.firstToRate') }}</div>
    </div>
  </div>
</template>

<style scoped>
.no-margin-loader :deep(.v-skeleton-loader__bone) {
  margin: 0 0 0 8px;
}
</style>
