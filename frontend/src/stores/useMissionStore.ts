import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import L from 'leaflet'
import type { Mission, Pod } from '@/types/api-types'
import LeafletUtils from '@/lib/leaflet-utils.ts'
import MISSION_STATUS from '@/lib/mission/mission-status.ts'
import useSnackbar from '@/composables/useSnackbar.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import { useSegmentStore } from '@/stores/useSegmentStore.ts'

export const useMissionStore = defineStore('mission', () => {
  const mission = ref<Mission | null>(null)
  const loading = ref<boolean>(false)

  const segmentStore = useSegmentStore()
  const router = useRouter()
  const { sendMessage, sendErrorMessage } = useSnackbar()
  const { t } = useI18n()

  const missionLength = computed<number>(() => {
    if (!mission.value || !mission.value?.segments?.length) return 0
    return mission.value.segments
      .map((segment) => L.polyline(segment.coordinates))
      .reduce(
        (total: number, polyLine: L.Polyline) => total + LeafletUtils.getPolylineLength(polyLine),
        0,
      )
  })

  async function loadMission(missionId: number, loadSegments: boolean = false): Promise<void> {
    try {
      loading.value = true
      mission.value = await HikeSafeService.getMissionById(missionId, true)
      if (loadSegments) segmentStore.loadMissionSegments(mission.value)
    } finally {
      loading.value = false
    }
  }

  async function createMission(missionData: Mission): Promise<void> {
    try {
      mission.value = await HikeSafeService.createMission(missionData)
      sendMessage(t('missions.missionCreated'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  async function updateMission(missionData: Mission): Promise<void> {
    if (!mission.value) return
    try {
      await HikeSafeService.updateMissionById(mission.value.id!, missionData)
      sendMessage(t('missions.missionUpdated'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  async function deleteMission(): Promise<void> {
    if (!mission.value) return
    try {
      await HikeSafeService.deleteMission(mission.value.id!)
      await router.push('/missions')
      sendMessage(t('missions.missionDeleted'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  async function cloneMission(): Promise<void> {
    if (!mission.value) return
    loading.value = true
    mission.value = {
      dueDate: mission.value.dueDate,
      reference: mission.value.reference,
      segments: mission.value.segments,
      status: MISSION_STATUS.ToDo,
      userId: 0,
      name: mission.value.name,
    }
    segmentStore.loadMissionSegments(mission.value)

    await router.push('/missions/new')
    loading.value = false
  }

  async function validateMission(): Promise<void> {
    if (!mission.value) return
    try {
      await HikeSafeService.updateMissionStatusById(mission.value.id!, MISSION_STATUS.Validated)
      mission.value.status = MISSION_STATUS.Validated
      sendMessage(t('missions.missionUpdated'))
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    }
  }

  function updateMissionPod(newPod: Pod): void {
    if (!mission.value) return
    const index: number | undefined = mission.value.pods?.findIndex(
      (pod: Pod) => pod.id == newPod.id,
    )

    if (index == undefined || index == -1) return
    mission.value.pods![index] = newPod
  }

  function deleteMissionPod(podId: number): void {
    if (!mission.value) return
    const index: number | undefined = mission.value.pods?.findIndex((pod: Pod) => pod.id == podId)

    if (index == undefined || index == -1) return
    mission.value.pods!.splice(index, 1)
  }

  function $reset(): void {
    mission.value = null
    loading.value = false
  }

  return {
    mission,
    missionLength,
    loading,
    loadMission,
    createMission,
    updateMission,
    deleteMission,
    cloneMission,
    validateMission,
    updateMissionPod,
    deleteMissionPod,
    $reset,
  }
})
