import axios from 'axios'
import Formatter from '@/lib/formatter.js'
import KeycloakService from '@/service/KeycloakService.js'

const HikeSafeInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
})

export const extractData = (response) => {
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

export default HikeSafeInstance
