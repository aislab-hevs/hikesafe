<script setup lang="ts">
import type { Pod } from '@/types/api-types'
import { PodTypeUtils } from '@/lib/pod/pod-type.ts'
import PodDialogMobileBaseLevelCard from '@/components/pod/dialog/mobile/PodDialogMobileBaseLevelCard.vue'
import PodStatusChip from '@/components/pod/PodStatusChip.vue'

interface PodDialogMobileBaseFieldsProps {
  pod: Pod
}

defineProps<PodDialogMobileBaseFieldsProps>()
</script>

<template>
  <div class="d-flex flex-column ga-3">
    <div class="d-flex justify-space-between align-center">
      <div class="text-title-large">{{ $t(PodTypeUtils.getTranslationKey(pod.type)) }}</div>
      <PodStatusChip :status="pod.status" />
    </div>
    <template v-if="pod.description">
      <div>
        <div class="uppercase-text text-title-small opacity-80">
          {{ $t('fieldNames.description') }}
        </div>
        <div>{{ pod.description }}</div>
      </div>
      <v-divider />
    </template>
    <div class="d-flex ga-3">
      <PodDialogMobileBaseLevelCard class="flex-1-1-0" :pod pod-level="technicalLevel" />
      <PodDialogMobileBaseLevelCard class="flex-1-1-0" :pod pod-level="riskLevel" />
    </div>
  </div>
</template>

<style scoped></style>
