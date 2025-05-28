import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'

const getAllMissions = async (detailed = false, reference = false) => {
  const response = await HikeSafeInstance.get('missions/', { params: { detailed, reference } })
  return response.data
}

const createMission = async (mission) => {
  const response = await HikeSafeInstance.put('missions/', mission)
  return response.data
}

const MissionService = {
  getAllMissions,
  createMission,
}

export default MissionService
