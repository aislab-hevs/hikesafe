<script setup lang="ts">
import { mdiStar } from '@mdi/js'
import KeycloakService from '@/service/KeycloakService.ts'
import RouteInfoCardTitle from '@/components/route/RouteInfoCardTitle.vue'
import RouteRatingCommentsSection from '@/components/route/rating/comment/RouteRatingCommentsSection.vue'
import RouteRatingOverview from '@/components/route/rating/RouteRatingOverview.vue'
import RouteUserRating from '@/components/route/rating/comment/RouteUserRating.vue'
import RouteUserRatingOffline from '@/components/route/rating/comment/RouteUserRatingOffline.vue'
</script>

<template>
  <v-card class="pa-3">
    <RouteInfoCardTitle :title="$t('routeOverview.rating.reviews')" :icon="mdiStar" />
    <div class="mt-md-3 d-flex ga-3 align-start flex-column flex-md-row">
      <RouteRatingOverview class="w-100 w-md-25" />
      <div class="w-100 w-md-auto flex-grow-1">
        <RouteUserRating v-if="KeycloakService.isLoggedIn.value" />
        <RouteUserRatingOffline v-else />
        <RouteRatingCommentsSection class="flex-grow-1 mt-2" />
      </div>
    </div>
  </v-card>
</template>

<style scoped></style>
