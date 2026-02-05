import type { Coordinates, Pod, PodQuery, PodQueryResult } from '@/types/api-types'
import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.ts'
import PublicHikeSafeInstance from '@/service/backend-calls/instances/PublicInstance.ts'

async function findPods(routeData: Coordinates[]): Promise<Pod[]> {
  const response = await PublicHikeSafeInstance.post('pod/public/search/', routeData)
  return response.data
}

async function getAllPods(podQuery: PodQuery): Promise<PodQueryResult> {
  const response = await HikeSafeInstance.post('pod/private/filter/', podQuery)
  return response.data
}

async function getPodImage(imageId: number): Promise<string> {
  const response = await PublicHikeSafeInstance.get(`pod/public/image/${imageId}/`, {
    responseType: 'blob',
  })
  return URL.createObjectURL(response.data)
}

async function getPrivatePodImage(imageId: number): Promise<string> {
  const response = await HikeSafeInstance.get(`pod/private/image/${imageId}/`, {
    responseType: 'blob',
  })
  return URL.createObjectURL(response.data)
}

async function updatePod(pod: Pod): Promise<Pod> {
  const response = await HikeSafeInstance.post(`/pod/private/${pod.id}/data/`, pod)
  return response.data
}

async function deletePod(podId: number): Promise<void> {
  await HikeSafeInstance.delete(`pod/private/${podId}/`)
}

const PodService = {
  findPods,
  getAllPods,
  getPodImage,
  getPrivatePodImage,
  updatePod,
  deletePod,
}

export default PodService
