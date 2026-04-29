import axios from 'axios'

const normalizeBaseUrl = (url: string) => url.replace(/\/+$/, '')

const BASE_URL = normalizeBaseUrl(
  import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.PROD ? 'https://authapp-server-m0s5.onrender.com' : 'http://localhost:3500'),
)

export default axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
})

export const axiosPrivate = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})
