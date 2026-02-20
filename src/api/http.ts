import axios from 'axios'

export const BASE_URL = 'https://attendme-backend.runasp.net'

export const http = axios.create({
  baseURL: BASE_URL,
})

http.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token')
  const url = config.url ?? ''

  // NIE doklejaj Authorization do endpointu logowania
  const isLoginRequest = url.startsWith('/user/login')

  if (token && !isLoginRequest) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})