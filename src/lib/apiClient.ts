import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios"
import { getAccessToken, getRefreshToken, useAuthStore } from "@/stores/authStore"
import { getAttemptToken } from "@/stores/attemptStore"
import type { ApiResponse } from "@/types/api"

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1",
  headers: { "Content-Type": "application/json" },
})

// Two disjoint auth schemes share this one client: admin JWT for /admin/**,
// and a short-lived attempt-scoped token for /public/attempts/**.
apiClient.interceptors.request.use((config) => {
  const isAttemptCall = (config.url ?? "").startsWith("/public/attempts")
  const token = isAttemptCall ? getAttemptToken() : getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let isRefreshing = false
let failedQueue: Array<{
  resolve: (token: string) => void
  reject: (err: unknown) => void
}> = []

function processQueue(error: unknown, token: string | null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (token) resolve(token)
    else reject(error)
  })
  failedQueue = []
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined
    const isAttemptCall = (originalRequest?.url ?? "").startsWith("/public/attempts")

    if (error.response?.status === 403) {
      return Promise.reject(error)
    }

    // Attempt-token calls have no refresh mechanism (single-purpose, short-lived) —
    // a 401 here just means the attempt expired or the token is invalid.
    if (isAttemptCall) {
      return Promise.reject(error)
    }

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              resolve(apiClient(originalRequest))
            },
            reject,
          })
        })
      }

      originalRequest._retry = true
      isRefreshing = true
      const refreshToken = getRefreshToken()

      try {
        if (!refreshToken) throw new Error("Refresh token yoxdur")
        const { data } = await axios.post<ApiResponse<{ accessToken: string; refreshToken: string; email: string; adminId: string }>>(
          `${apiClient.defaults.baseURL}/admin/auth/refresh`,
          { refreshToken },
        )
        const { accessToken, refreshToken: newRefreshToken, email } = data.data
        useAuthStore.getState().setSession({ accessToken, refreshToken: newRefreshToken, email })
        processQueue(null, accessToken)
        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        useAuthStore.getState().clearSession()
        window.location.replace("/admin/login")
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  },
)

export default apiClient
