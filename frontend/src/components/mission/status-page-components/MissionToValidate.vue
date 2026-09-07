<script setup lang="ts">
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import type { Pod } from '@/types/api-types'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import RoutePodMap from '@/components/map/RoutePodMap.vue'
import MissionDetails from '@/components/mission/MissionDetails.vue'
import MissionActions from '@/components/mission/MissionActions.vue'
import MissionPodSelector from '@/components/mission/MissionPodSelector.vue'

const missionStore = useMissionStore()
const { mission } = storeToRefs(missionStore)

const selectedPod = ref<Pod | null>()

watch(
  () => mission.value?.pods,
  () => {
    if (!mission.value?.pods || !selectedPod.value) return
    const index: number | undefined = mission.value.pods.findIndex(
      (pod: Pod) => pod.id == selectedPod.value!.id,
    )

    if (index == -1 || index == undefined) {
      selectedPod.value = null
    } else {
      selectedPod.value = mission.value.pods[index]
    }
  },
  { deep: true },
)
</script>

<template>
  <div class="w-100 d-flex flex-grow-1 ga-3">
    <div class="w-100 d-flex flex-column ga-3">
      <v-card class="pa-3 flex-grow-1 h-50">
        <RoutePodMap
          :model-value="selectedPod"
          :pods="mission?.pods ?? []"
          :segments="mission?.segments ?? []"
          use-private-image
        />
      </v-card>
      <MissionPodSelector v-model="selectedPod" class="h-50" />
    </div>
    <v-card class="pa-3 d-flex flex-column ga-3 w-100">
      <MissionDetails />
      <v-divider class="mt-auto" />
      <MissionActions />
    </v-card>
  </div>
</template>

<style scoped></style>
