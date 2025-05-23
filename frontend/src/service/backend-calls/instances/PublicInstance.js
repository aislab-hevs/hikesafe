import axios from 'axios'
import Formatter from '@/lib/formatter.js'
import { extractData } from '@/service/backend-calls/instances/ProtectedInstance.js'

const PublicHikeSafeInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
})

PublicHikeSafeInstance.interceptors.request.use((request) => {
  try {
    // if the request contains data, convert it to snake_case
    if (request.data) request.data = Formatter.snakeize(request.data)

    return request
  } catch (error) {
    return Promise.reject(error)
  }
})

PublicHikeSafeInstance.interceptors.response.use((response) => extractData(response))

export default PublicHikeSafeInstance
