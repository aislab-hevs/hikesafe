<script setup lang="ts">
import { computed } from 'vue'
import POD_STATUS, { PodStatusUtils } from '@/lib/mission/pod-status.ts'

interface PodStatusChipProps {
  status: POD_STATUS
  size?: string | number
}

const props = defineProps<PodStatusChipProps>()

const translationKey = computed<string>(() => PodStatusUtils.getTranslationKey(props.status))
const color = computed<string>(() => PodStatusUtils.getColor(props.status))
const icon = computed<string>(() => PodStatusUtils.getIcon(props.status))
</script>

<template>
  <v-chip :color :prepend-icon="icon" :size>{{ $t(translationKey) }}</v-chip>
</template>

<style scoped></style>
