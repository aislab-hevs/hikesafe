<script setup lang="ts">
import { useDisplay } from 'vuetify'
import KeycloakService from '@/service/KeycloakService.ts'
import RouteRatingStars from '@/components/route/rating/RouteRatingStars.vue'

const { mdAndUp } = useDisplay()
</script>

<template>
  <v-card
    class="pa-3 pa-md-5 d-flex flex-column flex-md-row ga-2 ga-md-5 align-md-center dashed-card"
    elevation="0"
    border
  >
    <RouteRatingStars v-if="mdAndUp" :model-value="0" size="24px" />
    <div>
      <div class="text-body-large font-weight-bold">
        {{ $t('routeOverview.rating.offlineTitle') }}
      </div>
      <div class="text-body-medium text-disabled">
        {{ $t('routeOverview.rating.offlineSubtitle') }}
      </div>
    </div>
    <v-btn class="w-100 w-md-auto ml-md-auto" color="primary" @click="KeycloakService.doLogin()">
      {{ $t('general.login') }}
    </v-btn>
  </v-card>
</template>

<style scoped>
.dashed-card {
  border-style: dashed;
}
</style>
