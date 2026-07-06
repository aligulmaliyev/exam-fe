import apiClient from "@/lib/apiClient"
import type { ApiResponse } from "@/types/api"
import type { LoginFormValues } from "@/features/auth/schemas/login.schema"

export interface LoginResponse {
  adminId: string
  email: string
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export const authService = {
  login: (payload: LoginFormValues) =>
    apiClient.post<ApiResponse<LoginResponse>>("/admin/auth/login", payload).then((r) => r.data.data),
}
