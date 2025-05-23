import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'
import PublicHikeSafeInstance from '@/service/backend-calls/instances/PublicInstance.js'

const getAllRoutes = async (detailed = false) => {
  const response = await PublicHikeSafeInstance.get('routes/', { params: { detailed } })
  return response.data
}

const getRoute = async (routeId, detailed = false) => {
  const response = await PublicHikeSafeInstance.get(`routes/${routeId}/`, { params: { detailed } })
  return response.data
}

const getSavedRoutes = async () => {
  const response = await HikeSafeInstance.get('routes/save/')
  return response.data
}

const saveRoute = async (routeId) => {
  const response = await HikeSafeInstance.post(`routes/save/${routeId}/`)
  return response.data
}

const deleteSavedRoute = async (routeId) => {
  const response = await HikeSafeInstance.delete(`routes/save/${routeId}/`)
  return response.data
}

const RouteService = {
  getAllRoutes,
  getRoute,
  getSavedRoutes,
  saveRoute,
  deleteSavedRoute,
}

export default RouteService
