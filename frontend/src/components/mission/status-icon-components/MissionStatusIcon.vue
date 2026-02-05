<script setup lang="ts">
import { computed } from 'vue'
import type { Anchor } from 'vuetify/framework'
import MISSION_STATUS, { MissionStatusUtils } from '@/lib/mission/mission-status.js'

interface MissionStatusIconProps {
  status: MISSION_STATUS
  size?: string
  tooltip?: boolean
  openDelay?: number
  location?: Anchor
}

const props = withDefaults(defineProps<MissionStatusIconProps>(), {
  size: 'large',
  tooltip: true,
  openDelay: 500,
  location: 'bottom',
})

const text = computed<string>(() => MissionStatusUtils.getTranslationKey(props.status))
const icon = computed<string>(() => MissionStatusUtils.getIcon(props.status))
const color = computed<string>(() => MissionStatusUtils.getColor(props.status))
</script>

<template>
  <v-tooltip :disabled="!tooltip" :text="$t(text)" :openDelay :location>
    <template #activator="{ props }">
      <v-icon v-bind="props" :icon :color :size />
    </template>
  </v-tooltip>
</template>

<style scoped></style>
