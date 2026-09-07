<script setup lang="ts">
import { useDisplay } from 'vuetify'
import { mdiChevronLeft, mdiChevronRight } from '@mdi/js'
import type { Pod } from '@/types/api-types'
import { PodTypeUtils } from '@/lib/pod/pod-type.ts'
import PodDialogBaseFields from '@/components/pod/dialog/PodDialogBaseFields.vue'
import PodDialogInfo from '@/components/pod/dialog/PodDialogInfo.vue'
import PodDialogLevelGroup from '@/components/pod/dialog/level-group/PodDialogLevelGroup.vue'
import PodDialogMobile from '@/components/pod/dialog/mobile/PodDialogMobile.vue'
import PodStatusChip from '@/components/pod/PodStatusChip.vue'
import PodDialogPodIndicator from '@/components/pod/dialog/PodDialogPodIndicator.vue'

export interface PodDialogProps {
  pod: Pod | null | undefined
  usePrivateImage?: boolean
  showNavigationButtons?: boolean
  allPods?: Pod[]
}

export interface PodDialogEmits {
  next: []
  previous: []
}

const open = defineModel<boolean>({ default: false })
withDefaults(defineProps<PodDialogProps>(), { showNavigationButtons: false, allPods: () => [] })
defineEmits<PodDialogEmits>()

const { mdAndUp } = useDisplay()
</script>

<template>
  <template v-if="pod">
    <v-dialog v-if="mdAndUp" v-model="open" max-width="80%" max-height="80%" scrollable>
      <v-card class="rounded-lg">
        <v-card-title class="pt-4 pb-0">
          <div class="pb-3 d-flex ga-3 align-center">
            <div>{{ $t('routeOverview.podDetails') }}</div>
            <div class="text-disabled text-body-medium">#{{ pod.id }}</div>
            <v-chip size="small">{{ $t(PodTypeUtils.getTranslationKey(pod.type)) }}</v-chip>
            <PodStatusChip :status="pod.status" size="small" />
            <div v-if="showNavigationButtons" class="ml-auto d-flex ga-3 align-center">
              <PodDialogPodIndicator class="text-title-medium opacity-80" :pod :all-pods />
              <v-icon-btn variant="tonal" :icon="mdiChevronLeft" @click="$emit('previous')" />
              <v-icon-btn variant="tonal" :icon="mdiChevronRight" @click="$emit('next')" />
            </div>
          </div>
          <v-divider />
        </v-card-title>
        <v-card-text class="pt-3 pb-0">
          <div class="content-container">
            <PodDialogBaseFields :pod :use-private-image />
            <PodDialogLevelGroup :pod group="technical" />
            <PodDialogLevelGroup :pod group="danger" />
            <PodDialogLevelGroup :pod group="other" />
          </div>
        </v-card-text>
        <div class="flex-shrink-0 px-6 pb-4">
          <v-divider class="mb-3" />
          <PodDialogInfo :pod />
        </div>
      </v-card>
    </v-dialog>
    <PodDialogMobile
      v-else
      v-model="open"
      :pod
      :all-pods
      :use-private-image
      :show-navigation-buttons
      @next="$emit('next')"
      @previous="$emit('previous')"
    />
  </template>
</template>

<style scoped>
.content-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
</style>
