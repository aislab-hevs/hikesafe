<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { mdiCheck, mdiContentCopy, mdiDelete } from '@mdi/js'
import MISSION_STATUS from '@/lib/mission/mission-status.ts'
import POD_STATUS from '@/lib/mission/pod-status.ts'
import useConfirm from '@/composables/useConfirm.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'

const missionStore = useMissionStore()
const { openDialog } = useConfirm()

const { mission } = storeToRefs(missionStore)

const hasUnvalidatedPods = computed<boolean>(
  () => mission.value?.pods?.some((pod) => pod.status != POD_STATUS.validated) ?? true,
)

function deleteMission(): void {
  openDialog('missions.deleteMission', 'missions.deleteMissionContent', missionStore.deleteMission)
}
</script>

<template>
  <div class="d-flex flex-column ga-3">
    <v-btn
      v-if="mission?.status == MISSION_STATUS.ToValidate"
      color="success"
      :prepend-icon="mdiCheck"
      :disabled="hasUnvalidatedPods"
      @click="missionStore.validateMission()"
    >
      {{ $t('missions.validateMission') }}
    </v-btn>
    <div class="d-flex ga-3 justify-space-between">
      <v-btn
        class="flex-1-1-0"
        color="primary"
        :prepend-icon="mdiContentCopy"
        @click="missionStore.cloneMission()"
      >
        {{ $t('missions.cloneMission') }}
      </v-btn>
      <v-btn class="flex-1-1-0" color="error" :prepend-icon="mdiDelete" @click="deleteMission()">
        {{ $t('missions.deleteMission') }}
      </v-btn>
    </div>
  </div>
</template>

<style scoped></style>
