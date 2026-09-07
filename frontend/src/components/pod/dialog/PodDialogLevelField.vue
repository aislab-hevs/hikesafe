<script setup lang="ts">
import type { Pod } from '@/types/api-types'
import DangerColors from '@/lib/danger-colors.ts'
import { type PodLevel } from '@/lib/pod/pod-choices.ts'
import { type BaseLevel } from '@/lib/route-choices.ts'
import usePodLevelChoice from '@/composables/pod/usePodLevelChoice.ts'
import LevelIndicator from '@/components/general/LevelIndicator.vue'

interface PodDialogLevelFieldProps {
  pod: Pod
  podLevel: BaseLevel | PodLevel
}

const props = defineProps<PodDialogLevelFieldProps>()
const { choices, choiceIndex, description, titleKey } = usePodLevelChoice(
  () => props.pod,
  () => props.podLevel,
)
</script>

<template>
  <div>
    <v-tooltip class="tooltip" location="bottom left" open-delay="200" max-width="400">
      <template #activator="{ props }">
        <div v-bind="props" class="d-flex justify-space-between mx-1 my-2">
          <div class="mr-3">
            <div class="unselectable">{{ $t(titleKey) }}</div>
            <div
              class="text-label-large unselectable"
              :class="DangerColors.getTextClass(pod[podLevel])"
            >
              {{ $t(description) }}
            </div>
          </div>
          <LevelIndicator :level="pod[podLevel]" :max-level="choices.length" />
        </div>
      </template>
      <template #default>
        <div
          v-for="(podChoice, index) in choices"
          :key="podChoice.value"
          class="d-flex ga-3 py-1 px-2 rounded-md"
          :class="{ [DangerColors.getBackgroundClass(pod[podLevel])]: index == choiceIndex }"
        >
          <div class="unselectable">{{ podChoice.value }}</div>
          <div class="unselectable">{{ $t(podChoice.key) }}</div>
        </div>
      </template>
    </v-tooltip>
    <v-divider />
  </div>
</template>

<style scoped>
.tooltip > :deep(div:first-of-type) {
  padding: 5px;
}
</style>
