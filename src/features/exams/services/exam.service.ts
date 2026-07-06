import apiClient from "@/lib/apiClient"
import type { ApiResponse, PageResponse } from "@/types/api"
import type { Exam, ExamDetail, ExamPayload } from "@/features/exams/types/exam.types"

export interface ExamListParams {
  page?: number
  limit?: number
  status?: string
  search?: string
}

export const examService = {
  getAll: (params: ExamListParams) =>
    apiClient.get<ApiResponse<PageResponse<Exam>>>("/admin/exams", { params }).then((r) => r.data.data),
  getById: (id: string) => apiClient.get<ApiResponse<ExamDetail>>(`/admin/exams/${id}`).then((r) => r.data.data),
  create: (payload: ExamPayload) =>
    apiClient.post<ApiResponse<ExamDetail>>("/admin/exams", payload).then((r) => r.data.data),
  update: (id: string, payload: ExamPayload) =>
    apiClient.put<ApiResponse<ExamDetail>>(`/admin/exams/${id}`, payload).then((r) => r.data.data),
  remove: (id: string) => apiClient.delete(`/admin/exams/${id}`),
  publish: (id: string) => apiClient.post<ApiResponse<ExamDetail>>(`/admin/exams/${id}/publish`).then((r) => r.data.data),
  close: (id: string) => apiClient.post<ApiResponse<ExamDetail>>(`/admin/exams/${id}/close`).then((r) => r.data.data),
  reopen: (id: string) => apiClient.post<ApiResponse<ExamDetail>>(`/admin/exams/${id}/reopen`).then((r) => r.data.data),
  duplicate: (id: string) => apiClient.post<ApiResponse<ExamDetail>>(`/admin/exams/${id}/duplicate`).then((r) => r.data.data),
}
