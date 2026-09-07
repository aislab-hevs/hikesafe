<script setup lang="ts">
import type { Pod } from '@/types/api-types'
import PodDialogLevelField from '@/components/pod/dialog/PodDialogLevelField.vue'
import PodImageCarousel from '@/components/pod/PodImageCarousel.vue'

interface PodDialogBaseFieldsProps {
  pod: Pod
  usePrivateImage?: boolean
}

withDefaults(defineProps<PodDialogBaseFieldsProps>(), { usePrivateImage: false })
</script>

<template>
  <div class="d-flex flex-column ga-3">
    <PodImageCarousel class="image-carousel" :pod :use-private-image />
    <v-divider class="mt-1" />
    <template v-if="pod.description">
      <div>
        <div class="uppercase-text text-title-small opacity-80">
          {{ $t('fieldNames.description') }}
        </div>
        <div>{{ pod.description }}</div>
      </div>
      <v-divider />
    </template>
    <div>
      <div class="uppercase-text text-title-small opacity-80">{{ $t('podDialog.general') }}</div>
      <PodDialogLevelField :pod pod-level="technicalLevel" />
      <PodDialogLevelField :pod pod-level="riskLevel" />
    </div>
  </div>
</template>

<style scoped>
.image-carousel {
  height: 320px;
}

.uppercase-text {
  text-transform: uppercase;
}
</style>
