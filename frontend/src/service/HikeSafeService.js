import axios from 'axios'
import KeycloakService from '@/service/KeycloakService.js'
import Formatter from '@/lib/formatter.js'

const HikeSafeInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
})

const extractData = (response) => {
  if (response.data && response.headers['content-type'] === 'application/json') {
    response.data = Formatter.camelize(response.data)
  }
  return response
}

HikeSafeInstance.interceptors.request.use((request) => {
  try {
    const header = () => {
      request.headers = {
        Authorization: `Bearer ${KeycloakService.getAccessToken()}`,
        'Content-Type': 'application/json',
      }
      return Promise.resolve(request)
    }

    KeycloakService.updateToken(header)

    // if the request contains data, convert it to snake_case
    if (request.data) {
      request.data = Formatter.snakeize(request.data)
    }

    return request
  } catch (error) {
    return Promise.reject(error)
  }
})

HikeSafeInstance.interceptors.response.use(
  (response) => extractData(response),
  async (error) => {
    if (error.status === 401 || error.response.status === 401) {
      const { config } = error
      config.headers.Authorization = `Bearer ${KeycloakService.getAccessToken()}`

      try {
        const response = await axios.request(config)
        return extractData(response)
      } catch (exception) {
        return Promise.reject(exception)
      }
    }

    return Promise.reject(error)
  },
)

const importGpxData = async (data) => {
  const response = await HikeSafeInstance.put('import/gpx', data)
  return response.data
}

const getAllRoutes = async (detailed = false) => {
  const response = await HikeSafeInstance.get('routes/', { params: { detailed } })
  return response.data
}

const getRoute = async (routeId, detailed = false) => {
  const response = await HikeSafeInstance.get(`routes/${routeId}/`, { params: { detailed } })
  return response.data
}

const getPodTypes = async () => {
  const response = await HikeSafeInstance.get('pod/types/')
  return response.data
}

const findPods = async (routeData) => {
  const response = await HikeSafeInstance.post('pod/search/', routeData)
  return response.data
}

const getPodImage = async (imageId) => {
  const response = await HikeSafeInstance.get(`pod/image/${imageId}/`, {
    responseType: 'blob',
  })
  return URL.createObjectURL(response.data)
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

const getUserRole = async () => {
  const response = await HikeSafeInstance.get('users/role/')
  return response.data
}

const HikeSafeService = {
  importGpxData,
  getAllRoutes,
  getRoute,
  getPodTypes,
  findPods,
  getPodImage,
  getSavedRoutes,
  saveRoute,
  deleteSavedRoute,
  getUserRole,
}

export default HikeSafeService
