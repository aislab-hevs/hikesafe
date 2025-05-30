import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'
import RouteService from '@/service/backend-calls/RouteService.js'
import PodService from '@/service/backend-calls/PodService.js'
import UserService from '@/service/backend-calls/UserService.js'
import MissionService from '@/service/backend-calls/MissionService.js'

const importGpxData = async (data) => {
  const response = await HikeSafeInstance.put('import/gpx', data)
  return response.data
}

// API calls are split into different files, to improve readability.
const HikeSafeService = {
  ...RouteService,
  ...PodService,
  ...UserService,
  ...MissionService,
  importGpxData,
}

export default HikeSafeService
