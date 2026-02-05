import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.ts'
import MissionService from '@/service/backend-calls/MissionService.ts'
import PodService from '@/service/backend-calls/PodService.ts'
import RouteService from '@/service/backend-calls/RouteService.ts'
import UserService from '@/service/backend-calls/UserService.ts'
import type { MessageResponse, Route } from '@/types/api-types'

async function importGpxData(data: Route): Promise<MessageResponse> {
  const response = await HikeSafeInstance.put('import/gpx', data)
  return response.data
}

// API calls are split into different files, to improve readability.
const HikeSafeService = {
  ...MissionService,
  ...PodService,
  ...RouteService,
  ...UserService,
  importGpxData,
}

export default HikeSafeService
