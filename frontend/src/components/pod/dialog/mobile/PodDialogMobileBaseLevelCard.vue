<script setup lang="ts">
import { computed } from 'vue'
import type { Pod } from '@/types/api-types'
import { type BaseLevel } from '@/lib/route-choices.ts'
import DangerColors from '@/lib/danger-colors.ts'
import usePodLevelChoice from '@/composables/pod/usePodLevelChoice.ts'
import LevelIndicator from '@/components/general/LevelIndicator.vue'

interface PodDialogMobileBaseLevelCardProps {
  pod: Pod
  podLevel: BaseLevel
}

const props = defineProps<PodDialogMobileBaseLevelCardProps>()

const { choices, description, titleKey } = usePodLevelChoice(
  () => props.pod,
  () => props.podLevel,
)
const textClass = computed<string>(() => DangerColors.getTextClass(props.pod[props.podLevel]))
</script>

<template>
  <v-card class="d-flex flex-column justify-space-between pa-3 unselectable">
    <div class="d-flex justify-space-between">
      <div class="text-disabled">{{ $t(titleKey) }}</div>
      <div class="text-title-large font-weight-bold" :class="textClass">{{ pod[podLevel] }}</div>
    </div>
    <div class="text-label-large pb-1" :class="textClass">{{ $t(description) }}</div>
    <LevelIndicator variant="lines" :level="pod[podLevel]" :max-level="choices.length" />
  </v-card>
</template>

<style scoped></style>
