import apiClient from "@/lib/apiClient"
import type { ApiResponse } from "@/types/api"
import type { DashboardStats } from "@/features/dashboard/types/dashboard.types"

export const dashboardService = {
  getStats: () => apiClient.get<ApiResponse<DashboardStats>>("/admin/dashboard/stats").then((r) => r.data.data),
}
