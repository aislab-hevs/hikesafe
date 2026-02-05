<script setup lang="ts">
import { computed } from 'vue'
import MISSION_STATUS, { MissionStatusUtils } from '@/lib/mission/mission-status.js'

interface MissionStatusChipProps {
  status: MISSION_STATUS
}

const props = defineProps<MissionStatusChipProps>()

const translationKey = computed<string>(() => MissionStatusUtils.getTranslationKey(props.status))
const color = computed<string>(() => MissionStatusUtils.getColor(props.status))
const icon = computed<string>(() => MissionStatusUtils.getIcon(props.status))
</script>

<template>
  <v-chip :color :prepend-icon="icon">{{ $t(translationKey) }}</v-chip>
</template>

<style scoped></style>
