import axios from 'axios'
import { API_BASE_URL } from '../config/env'

const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    const message = error?.response?.data?.message || error.message || 'Request failed'
    return Promise.reject(Object.assign(new Error(message), { status, cause: error }))
  },
)

export default http
