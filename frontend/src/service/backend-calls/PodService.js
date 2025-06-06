import PublicHikeSafeInstance from '@/service/backend-calls/instances/PublicInstance.js'

const findPods = async (routeData) => {
  const response = await PublicHikeSafeInstance.post('pod/public/search/', routeData)
  return response.data
}

const getPodImage = async (imageId) => {
  const response = await PublicHikeSafeInstance.get(`pod/public/image/${imageId}/`, {
    responseType: 'blob',
  })
  return URL.createObjectURL(response.data)
}

const getPodTypes = async () => {
  const response = await PublicHikeSafeInstance.get('pod/public/types/')
  return response.data
}

const PodService = {
  findPods,
  getPodImage,
  getPodTypes,
}

export default PodService
