import type { Mission } from '@/types/api-types'
import type MISSION_STATUS from '@/lib/mission/mission-status.ts'
import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.ts'

async function getAllMissions(
  detailed: boolean = false,
  reference: boolean = false,
): Promise<Mission[]> {
  const response = await HikeSafeInstance.get('missions/', { params: { detailed, reference } })
  return response.data
}

async function getMissionById(missionId: number, detailed: boolean = false): Promise<Mission> {
  const response = await HikeSafeInstance.get(`missions/${missionId}/`, { params: { detailed } })
  return response.data
}

async function updateMissionById(missionId: number, updatedMission: Mission): Promise<void> {
  await HikeSafeInstance.post(`missions/${missionId}/`, updatedMission)
}

async function updateMissionStatusById(missionId: number, status: MISSION_STATUS): Promise<void> {
  await HikeSafeInstance.post(`missions/${missionId}/status/`, { status })
}

async function createMission(mission: Mission): Promise<Mission> {
  const response = await HikeSafeInstance.put('missions/', mission)
  return response.data
}

async function deleteMission(missionId: number): Promise<void> {
  await HikeSafeInstance.delete(`missions/${missionId}/`)
}

const MissionService = {
  getAllMissions,
  getMissionById,
  updateMissionById,
  updateMissionStatusById,
  createMission,
  deleteMission,
}

export default MissionService
