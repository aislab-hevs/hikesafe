<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Route } from '@/types/api-types'
import type { RouteLevel } from '@/lib/route-choices.ts'
import RouteIndicators from '@/components/route/RouteIndicators.vue'
import RouteRatingStars from '@/components/route/rating/RouteRatingStars.vue'

interface RoutePopupProps {
  route: Route
}

type Level = Extract<RouteLevel, 'physicalLevel' | 'technicalLevel' | 'riskLevel'>

const props = defineProps<RoutePopupProps>()
const router = useRouter()

const levels: Level[] = ['physicalLevel', 'technicalLevel', 'riskLevel']

function onClick(): void {
  router.push(`route/${props.route.id}`)
}
</script>

<template>
  <div class="d-flex flex-column ga-2">
    <div class="font-weight-bold text-body-medium">{{ route.name }}</div>
    <div class="d-flex align-center ga-2">
      <template v-if="route.rating">
        <RouteRatingStars :model-value="route.rating" outlined />
        <div class="font-weight-bold">{{ route.rating?.toFixed(1) }}</div>
        <div>·</div>
      </template>
      <div>{{ $t('routeOverview.rating.reviewsCount', route.numberOfRatings) }}</div>
    </div>
    <div class="d-flex ga-2">
      <v-chip
        v-for="level in levels"
        :key="level"
        variant="flat"
        size="small"
        :color="`danger-${route[level]}`"
        label
      >
        {{
          $t(`fieldNames.numbered`, {
            label: $t(`fieldNames.${level}`),
            level: route[level],
          })
        }}
      </v-chip>
    </div>
    <RouteIndicators :route />
    <v-btn color="primary" variant="flat" @click="onClick()">{{ $t('home.openRoute') }}</v-btn>
  </div>
</template>

<style scoped></style>
