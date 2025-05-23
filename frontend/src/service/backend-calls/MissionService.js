import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'

const createMission = async (mission) => {
  const response = await HikeSafeInstance.put('missions/', mission)
  return response.data
}

const MissionService = {
  createMission,
}

export default MissionService
