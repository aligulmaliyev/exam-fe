import apiClient from "@/lib/apiClient"
import type { ApiResponse } from "@/types/api"
import type { AttemptDetail, AttemptSummary, ProctorReport } from "@/features/exams/types/attemptAdmin.types"

export const attemptAdminService = {
  getByExam: (examId: string) =>
    apiClient.get<ApiResponse<AttemptSummary[]>>(`/admin/exams/${examId}/attempts`).then((r) => r.data.data),
  getDetail: (examId: string, attemptId: string) =>
    apiClient.get<ApiResponse<AttemptDetail>>(`/admin/exams/${examId}/attempts/${attemptId}`).then((r) => r.data.data),
  getProctorReport: (examId: string, attemptId: string) =>
    apiClient.get<ApiResponse<ProctorReport>>(`/admin/exams/${examId}/attempts/${attemptId}/proctor-report`).then((r) => r.data.data),
  gradeAnswer: (examId: string, attemptId: string, examQuestionId: string, earnedPoints: number) =>
    apiClient
      .put<ApiResponse<AttemptDetail>>(`/admin/exams/${examId}/attempts/${attemptId}/questions/${examQuestionId}/grade`, { earnedPoints })
      .then((r) => r.data.data),
}
