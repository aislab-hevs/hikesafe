import type { Rating, Route, SavedRoute } from '@/types/api-types'
import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.ts'
import PublicHikeSafeInstance from '@/service/backend-calls/instances/PublicInstance.ts'

async function getAllRoutes(detailed: boolean = false): Promise<Route[]> {
  const response = await PublicHikeSafeInstance.get('routes/', { params: { detailed } })
  return response.data
}

async function getRoute(routeId: number, detailed: boolean = false): Promise<Route> {
  const response = await PublicHikeSafeInstance.get(`routes/${routeId}/`, { params: { detailed } })
  return response.data
}

async function getSavedRoutes(): Promise<SavedRoute[]> {
  const response = await HikeSafeInstance.get('routes/save/')
  return response.data
}

async function saveRoute(routeId: number): Promise<void> {
  await HikeSafeInstance.post(`routes/save/${routeId}/`)
}

async function deleteSavedRoute(routeId: number): Promise<void> {
  await HikeSafeInstance.delete(`routes/save/${routeId}/`)
}

async function addRating(routeId: number, rating: number, comment: string | null): Promise<Rating> {
  const response = await HikeSafeInstance.post(`routes/rating/${routeId}/`, { rating, comment })
  return response.data
}

async function updateRating(
  routeId: number,
  rating: number,
  comment: string | null,
): Promise<void> {
  await HikeSafeInstance.put(`routes/rating/${routeId}/`, { rating, comment })
}

async function deleteRating(routeId: number): Promise<void> {
  await HikeSafeInstance.delete(`routes/rating/${routeId}/`)
}

const RouteService = {
  getAllRoutes,
  getRoute,
  getSavedRoutes,
  saveRoute,
  deleteSavedRoute,
  addRating,
  updateRating,
  deleteRating,
}

export default RouteService
