<script setup lang="ts">
import { computed } from 'vue'
import POD_STATUS, { PodStatusUtils } from '@/lib/mission/pod-status.ts'

interface PodStatusIconProps {
  status: POD_STATUS
}

const props = defineProps<PodStatusIconProps>()

const color = computed<string>(() => PodStatusUtils.getColor(props.status))
const icon = computed<string>(() => PodStatusUtils.getIcon(props.status))
</script>

<template>
  <v-icon :color :icon />
</template>

<style scoped></style>
