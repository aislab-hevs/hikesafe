import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'

const getAllMissions = async (detailed = false, reference = false) => {
  const response = await HikeSafeInstance.get('missions/', { params: { detailed, reference } })
  return response.data
}

const getMissionById = async (missionId, detailed = false) => {
  const response = await HikeSafeInstance.get(`missions/${missionId}/`, { params: { detailed } })
  return response.data
}

const updateMissionById = async (missionId, updatedMission) => {
  const response = await HikeSafeInstance.post(`missions/${missionId}/`, updatedMission)
  return response.data
}

const createMission = async (mission) => {
  const response = await HikeSafeInstance.put('missions/', mission)
  return response.data
}

const deleteMission = async (missionId) => {
  const response = await HikeSafeInstance.delete(`missions/${missionId}/`)
  return response.data
}

const MissionService = {
  getAllMissions,
  getMissionById,
  updateMissionById,
  createMission,
  deleteMission,
}

export default MissionService
