<script setup>
import MISSION_STATUS from '@/lib/mission/mission-status.js'
import {
  mdiCheckCircleOutline,
  mdiDotsHorizontalCircleOutline,
  mdiHelp,
  mdiPauseCircleOutline,
  mdiPlayCircleOutline,
} from '@mdi/js'
import mapStatusName from '@/lib/mission/mission-status-mapper.js'

const props = defineProps({
  status: { type: String, required: true },
  size: { default: 'large' },
  tooltip: { type: Boolean, default: true },
  openDelay: { type: Number, default: 500 },
  location: { type: String, default: 'bottom' },
})

let icon
let color

switch (props.status) {
  case MISSION_STATUS.ToDo:
    icon = mdiDotsHorizontalCircleOutline
    color = 'primary'
    break
  case MISSION_STATUS.Started:
    icon = mdiPlayCircleOutline
    color = 'secondary'
    break
  case MISSION_STATUS.Stopped:
    icon = mdiPauseCircleOutline
    color = 'error'
    break
  case MISSION_STATUS.ToValidate:
    icon = mdiCheckCircleOutline
    color = 'warning'
    break
  case MISSION_STATUS.Validated:
    icon = mdiCheckCircleOutline
    color = 'success'
    break
  default:
    icon = mdiHelp
}
</script>

<template>
  <v-tooltip :disabled="!tooltip" :text="mapStatusName(status)" :openDelay :location>
    <template #activator="{ props }">
      <v-icon v-bind="props" :icon :color :size />
    </template>
  </v-tooltip>
</template>

<style scoped></style>
