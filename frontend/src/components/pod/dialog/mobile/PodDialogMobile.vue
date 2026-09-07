<script setup lang="ts">
import type { Pod } from '@/types/api-types'
import { mdiChevronLeft, mdiChevronRight, mdiClose } from '@mdi/js'
import type { PodDialogEmits, PodDialogProps } from '@/components/pod/dialog/PodDialog.vue'
import PodImageCarousel from '@/components/pod/PodImageCarousel.vue'
import PodDialogMobileBaseFields from '@/components/pod/dialog/mobile/PodDialogMobileBaseFields.vue'
import PodDialogLevelGroup from '@/components/pod/dialog/level-group/PodDialogLevelGroup.vue'
import PodDialogInfo from '@/components/pod/dialog/PodDialogInfo.vue'
import PodDialogPodIndicator from '@/components/pod/dialog/PodDialogPodIndicator.vue'

interface PodDialogMobileProps extends PodDialogProps {
  pod: Pod
  showNavigationButtons: boolean
  allPods: Pod[]
}

const open = defineModel<boolean>({ default: false })
defineProps<PodDialogMobileProps>()
defineEmits<PodDialogEmits>()
</script>

<template>
  <v-dialog v-model="open" fullscreen scrollable>
    <v-card>
      <v-card-title class="pa-0">
        <div class="title-bar pa-3">
          <v-icon-btn :icon="mdiClose" @click="open = false" />
          <div class="d-flex flex-column align-center">
            <div class="text-title-medium">{{ $t('routeOverview.podDetails') }}</div>
            <div class="d-flex align-center ga-3 text-disabled text-body-medium">
              <div>#{{ pod.id }}</div>
              <PodDialogPodIndicator v-if="showNavigationButtons" :pod :allPods />
            </div>
          </div>
          <div v-if="showNavigationButtons" class="ml-auto d-flex ga-3">
            <v-icon-btn variant="tonal" :icon="mdiChevronLeft" @click="$emit('previous')" />
            <v-icon-btn variant="tonal" :icon="mdiChevronRight" @click="$emit('next')" />
          </div>
        </div>
        <v-divider />
      </v-card-title>
      <v-card-text class="pa-0">
        <PodImageCarousel class="image-carousel" :pod :use-private-image />
        <PodDialogMobileBaseFields class="pa-4" :pod />
        <v-divider />
        <v-expansion-panels variant="accordion" flat>
          <PodDialogLevelGroup :pod group="technical" collapsable />
          <v-divider />
          <PodDialogLevelGroup :pod group="danger" collapsable />
          <v-divider />
          <PodDialogLevelGroup :pod group="other" collapsable />
        </v-expansion-panels>
        <v-divider />
        <PodDialogInfo class="pa-3" :pod table />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.title-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.image-carousel {
  height: 40%;
}
</style>
