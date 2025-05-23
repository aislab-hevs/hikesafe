import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'
import RouteService from '@/service/backend-calls/RouteService.js'
import PodService from '@/service/backend-calls/PodService.js'

const importGpxData = async (data) => {
  const response = await HikeSafeInstance.put('import/gpx', data)
  return response.data
}

const getUserRole = async () => {
  const response = await HikeSafeInstance.get('users/role/')
  return response.data
}

const HikeSafeService = {
  ...RouteService,
  ...PodService,
  importGpxData,
  getUserRole,
}

export default HikeSafeService
