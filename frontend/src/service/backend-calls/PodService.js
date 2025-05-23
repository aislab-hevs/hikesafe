import PublicHikeSafeInstance from '@/service/backend-calls/instances/PublicInstance.js'

const findPods = async (routeData) => {
  const response = await PublicHikeSafeInstance.post('pod/search/', routeData)
  return response.data
}

const getPodImage = async (imageId) => {
  const response = await PublicHikeSafeInstance.get(`pod/image/${imageId}/`, {
    responseType: 'blob',
  })
  return URL.createObjectURL(response.data)
}

const getPodTypes = async () => {
  const response = await PublicHikeSafeInstance.get('pod/types/')
  return response.data
}

const PodService = {
  findPods,
  getPodImage,
  getPodTypes,
}

export default PodService
