import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import type { Pod } from '@/types/api-types'
import type { PodFeature, PodLevel } from '@/lib/pod/pod-choices.ts'
import useSnackbar from '@/composables/useSnackbar.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'

const levelsToCheck: PodLevel[] = [
  'irregularLevel',
  'instabilityLevel',
  'slipperinessLevel',
  'obstacleHeightLevel',
  'longitudinalGradientLevel',
  'longitudinalGradientDangerLevel',
  'widthLevel',
  'downstreamSlopeGradient',
  'downstreamSlopeLength',
]

const featuresToCheck: PodFeature[] = [
  'hasLadders',
  'hasBridges',
  'hasStairs',
  'isVertigo',
  'isNarrow',
  'hasSteepTransversalIncline',
  'hasHandHelp',
  'isForestPath',
  'isRidge',
  'hasUpstreamObstacle',
  'isSlopeTowardsFall',
  'isPoorlyMarked',
  'hasSpecialImpactSituation',
  'probableImpact',
  'hasSafetyGuardrail',
  'hasRopes',
  'hasIcyPassage',
  'hasStream',
]

export const usePodEditorStore = defineStore('podEditor', () => {
  let originalPod: Pod | null
  const tempPod = ref<Pod | null>(null)

  const missionStore = useMissionStore()
  const { sendMessage, sendErrorMessage } = useSnackbar()
  const { t } = useI18n()

  const podChanged = computed<boolean>(() => {
    if (originalPod == null || tempPod.value == null) return true

    for (const level of levelsToCheck) {
      if (originalPod[level as PodLevel] != tempPod.value[level as PodLevel]) return true
    }

    for (const feature of featuresToCheck) {
      if (originalPod[feature as PodFeature] != tempPod.value[feature as PodFeature]) return true
    }

    if (originalPod.technicalLevel != tempPod.value.technicalLevel) return true
    if (originalPod.riskLevel != tempPod.value.riskLevel) return true

    if (originalPod.location.lng != tempPod.value.location.lng) return true
    if (originalPod.location.lat != tempPod.value.location.lat) return true

    if (originalPod.type != tempPod.value.type) return true
    if (originalPod.description != tempPod.value.description) return true

    return originalPod.status != tempPod.value.status
  })

  function setPod(pod: Pod): void {
    originalPod = structuredClone(pod)
    tempPod.value = structuredClone(pod)
  }

  async function updatePod(): Promise<void> {
    if (!tempPod.value) return

    try {
      const newPod: Pod = await HikeSafeService.updatePod(tempPod.value)
      missionStore.updateMissionPod(newPod)
      sendMessage(t('podEditor.podUpdated'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  async function deletePod(): Promise<void> {
    if (!tempPod.value) return
    try {
      await HikeSafeService.deletePod(tempPod.value.id)
      missionStore.deleteMissionPod(tempPod.value.id)
      sendMessage(t('podEditor.podDeleted'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  function $reset(): void {
    originalPod = null
    tempPod.value = null
  }

  return { tempPod, podChanged, setPod, updatePod, deletePod, $reset }
})
