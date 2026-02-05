<script setup lang="ts">
import MISSION_STATUS from '@/lib/mission/mission-status.ts'
import MissionStatusIcon from '@/components/mission/status-icon-components/MissionStatusIcon.vue'

const model = defineModel<MISSION_STATUS[]>({ default: () => [] })

const statuses: MISSION_STATUS[] = [
  MISSION_STATUS.ToDo,
  MISSION_STATUS.Started,
  MISSION_STATUS.Stopped,
  MISSION_STATUS.ToValidate,
  MISSION_STATUS.Validated,
]
</script>

<template>
  <v-btn-toggle v-model="model" border divided multiple>
    <v-btn v-for="status in statuses" :key="status" :value="status" icon>
      <MissionStatusIcon :status />
    </v-btn>
  </v-btn-toggle>
</template>

<style scoped></style>
