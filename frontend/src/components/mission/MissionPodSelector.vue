<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import {
  mdiAlert,
  mdiAlertOctagon,
  mdiChevronLeft,
  mdiChevronRight,
  mdiPlaylistRemove,
} from '@mdi/js'
import type { Pod } from '@/types/api-types'
import POD_STATUS, { PodStatusUtils } from '@/lib/mission/pod-status.ts'
import { useImageStore } from '@/stores/useImageStore.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import H3Title from '@/components/general/titles/H3Title.vue'
import KpiLevelCard from '@/components/general/kpi/KpiLevelCard.vue'
import PodEditor from '@/components/pod/editor/PodEditor.vue'
import PodDialog from '@/components/pod/dialog/PodDialog.vue'
import PodStatusChip from '@/components/pod/PodStatusChip.vue'

const model = defineModel<Pod | null>({ default: null })
const missionStore = useMissionStore()
const imageStore = useImageStore()

const { mission } = storeToRefs(missionStore)
const image = ref<string | null>()
const podDialogOpen = ref<boolean>(false)
const podEditorOpen = ref<boolean>(false)

const color = computed<string>(() =>
  PodStatusUtils.getColor(model.value?.status ?? POD_STATUS.pending),
)

const podIndex = computed<number>(() =>
  (mission.value?.pods ?? []).findIndex((pod: Pod) => pod.id == model.value?.id),
)

watch(model, async () => {
  if (!model.value) return
  image.value = await imageStore.getImage(model.value.images[0]!, true)
})

function selectFirstPod(): void {
  model.value = mission.value!.pods![0]!
}

function openPodDialog(): void {
  podDialogOpen.value = true
}

function openPodEditor(): void {
  podEditorOpen.value = true
}

function next(): void {
  const nextIndex: number = podIndex.value + 1
  const length: number = mission.value!.pods!.length

  if (nextIndex == length) {
    model.value = mission.value!.pods![0]!
  } else {
    model.value = mission.value!.pods![nextIndex]!
  }
}

function previous(): void {
  const nextIndex: number = podIndex.value - 1
  const lastIndex: number = mission.value!.pods!.length - 1

  if (nextIndex < 0) {
    model.value = mission.value!.pods![lastIndex]!
  } else {
    model.value = mission.value!.pods![nextIndex]!
  }
}
</script>

<template>
  <v-card class="pa-3">
    <div
      v-if="mission?.pods?.length == 0"
      class="w-100 h-100 d-flex ga-3 align-center justify-center"
    >
      <v-avatar :icon="mdiPlaylistRemove" color="error" rounded variant="tonal" />
      <H3Title>{{ $t('missions.noPodsInMission') }}</H3Title>
    </div>
    <div v-else-if="!model" class="w-100 h-100 d-flex flex-column ga-3 align-center justify-center">
      <H3Title>{{ $t('missions.noPodSelected') }}</H3Title>
      <div>{{ $t('missions.selectPodOnMap') }}</div>
      <div>{{ $t('general.or').toUpperCase() }}</div>
      <v-btn color="primary" variant="outlined" @click="selectFirstPod()">
        {{ $t('missions.selectFirstPod') }}
      </v-btn>
    </div>
    <div v-else class="d-flex ga-3 h-100">
      <div class="w-50 d-flex flex-column ga-3">
        <div class="d-flex justify-space-between align-center">
          <H3Title>{{ $t('missions.selectedPod') }}</H3Title>
          <PodStatusChip :status="model.status" />
        </div>
        <v-divider />
        <v-card class="pa-3 d-flex ga-3 justify-center align-center" elevation="0" border>
          <span class="text-title-medium unselectable">{{ $t('missions.podId') }}</span>
          <span :class="`text-${color}`" class="text-title-large font-weight-bold">
            {{ model?.id }}
          </span>
        </v-card>
        <div class="d-flex justify-space-between ga-3">
          <KpiLevelCard
            class="flex-1-1-0"
            :title="$t('fieldNames.technicalLevel')"
            :level="model.technicalLevel"
            :icon="mdiAlertOctagon"
          />
          <KpiLevelCard
            class="flex-1-1-0"
            :title="$t('fieldNames.riskLevel')"
            :level="model.riskLevel"
            :icon="mdiAlert"
          />
        </div>
        <div class="mt-auto">
          <div class="d-flex ga-3 align-center justify-center mt-auto">
            <v-icon-btn :icon="mdiChevronLeft" @click="previous()" />
            <span>{{ podIndex + 1 }} / {{ mission?.pods?.length ?? 0 }}</span>
            <v-icon-btn :icon="mdiChevronRight" @click="next()" />
          </div>
          <v-divider class="mb-3" />
          <div class="d-flex justify-space-between ga-3">
            <v-btn class="flex-1-1-0" color="primary" @click="openPodDialog()">
              {{ $t('missions.viewPod') }}
            </v-btn>
            <v-btn class="flex-1-1-0" color="primary" variant="outlined" @click="openPodEditor()">
              {{ $t('missions.editPod') }}
            </v-btn>
          </div>
        </div>
      </div>
      <div v-if="image" class="w-50 image-div" :style="{ backgroundImage: `url(${image})` }"></div>
      <v-skeleton-loader v-else class="w-50" />
    </div>
    <PodDialog v-model="podDialogOpen" :pod="model" use-private-image />
    <PodEditor v-model="podEditorOpen" :pod="model" />
  </v-card>
</template>

<style scoped>
.image-div {
  min-height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 5px;
}
</style>
