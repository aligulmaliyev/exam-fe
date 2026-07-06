import apiClient from "@/lib/apiClient"
import type { ApiResponse, PageResponse } from "@/types/api"
import type { Question, QuestionPayload } from "@/features/questions/types/question.types"

export interface QuestionListParams {
  page?: number
  limit?: number
  type?: string
  difficulty?: string
  search?: string
}

export const questionService = {
  getAll: (params: QuestionListParams) =>
    apiClient.get<ApiResponse<PageResponse<Question>>>("/admin/questions", { params }).then((r) => r.data.data),
  getById: (id: string) => apiClient.get<ApiResponse<Question>>(`/admin/questions/${id}`).then((r) => r.data.data),
  create: (payload: QuestionPayload) =>
    apiClient.post<ApiResponse<Question>>("/admin/questions", payload).then((r) => r.data.data),
  update: (id: string, payload: QuestionPayload) =>
    apiClient.put<ApiResponse<Question>>(`/admin/questions/${id}`, payload).then((r) => r.data.data),
  remove: (id: string) => apiClient.delete(`/admin/questions/${id}`),
}
