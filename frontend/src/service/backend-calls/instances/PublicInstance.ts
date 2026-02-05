import axios, { type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import Formatter from '@/lib/formatter.ts'
import { extractData } from '@/service/backend-calls/instances/ProtectedInstance.ts'

const PublicHikeSafeInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
})

PublicHikeSafeInstance.interceptors.request.use((request: InternalAxiosRequestConfig) => {
  try {
    // if the request contains data, convert it to snake_case
    if (request.data) request.data = Formatter.snakeize(request.data)

    return request
  } catch (error) {
    return Promise.reject(error)
  }
})

PublicHikeSafeInstance.interceptors.response.use((response: AxiosResponse) => extractData(response))

export default PublicHikeSafeInstance
