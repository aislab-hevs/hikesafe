<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import RoutePodMap from '@/components/map/RoutePodMap.vue'
import MissionDetails from '@/components/mission/MissionDetails.vue'
import MissionActions from '@/components/mission/MissionActions.vue'

const missionStore = useMissionStore()
const { mission } = storeToRefs(missionStore)
</script>

<template>
  <div class="w-100 d-flex flex-grow-1 ga-3">
    <v-card class="pa-3 flex-grow-1 w-100">
      <RoutePodMap
        :pods="mission?.pods ?? []"
        :segments="mission?.segments ?? []"
        use-private-image
      />
    </v-card>
    <v-card class="pa-3 d-flex flex-column ga-3 w-100">
      <MissionDetails />
      <v-divider class="mt-auto" />
      <MissionActions />
    </v-card>
  </div>
</template>

<style scoped></style>
