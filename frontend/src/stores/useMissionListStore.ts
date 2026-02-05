import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import type { Mission } from '@/types/api-types'
import MISSION_STATUS from '@/lib/mission/mission-status.ts'
import useSnackbar from '@/composables/useSnackbar.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'

function buildDefaultStatusFilter(): MISSION_STATUS[] {
  return [
    MISSION_STATUS.ToDo,
    MISSION_STATUS.Started,
    MISSION_STATUS.Stopped,
    MISSION_STATUS.ToValidate,
    MISSION_STATUS.Validated,
  ]
}

export const useMissionListStore = defineStore('missions', () => {
  const missions = ref<Mission[]>([])
  const loading = ref<boolean>(true)
  const nameFilter = ref<string>('')
  const statusFilter = ref<MISSION_STATUS[]>(buildDefaultStatusFilter())

  const { t } = useI18n()
  const { sendErrorMessage } = useSnackbar()
  const router = useRouter()

  const filteredMissions = computed<Mission[]>(() => {
    let filtered: Mission[] = [...missions.value]

    if (statusFilter.value.length < 5) {
      filtered = filtered.filter((mission) => statusFilter.value.includes(mission.status!))
    }

    if (nameFilter.value) {
      const name = nameFilter.value.replace(' ', '').toLowerCase()
      filtered = filtered.filter((mission) =>
        mission.name.replace(' ', '').toLowerCase().includes(name),
      )
    }

    return filtered
  })

  /**
   * Loads all mission to the missions list
   */
  async function loadMissions(): Promise<void> {
    try {
      loading.value = true
      missions.value = await HikeSafeService.getAllMissions()
    } catch {
      sendErrorMessage(t('general.somethingWentWrong'))
    } finally {
      loading.value = false
    }
  }

  /**
   * Opens the mission page for the missions with the provided id
   * @param id Mission id
   */
  async function openMission(id: number): Promise<void> {
    await router.push(`/missions/${id}`)
  }

  function $reset(): void {
    missions.value = []
    loading.value = true
    nameFilter.value = ''
    statusFilter.value = buildDefaultStatusFilter()
  }

  return {
    loading,
    missions,
    filteredMissions,
    nameFilter,
    statusFilter,
    loadMissions,
    openMission,
    $reset,
  }
})
