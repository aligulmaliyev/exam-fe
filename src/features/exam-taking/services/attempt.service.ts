import apiClient from "@/lib/apiClient"
import type { ApiResponse } from "@/types/api"
import type {
  PublicExam,
  QuestionAnswerValue,
  StartAttemptResponse,
  SubmitAttemptResponse,
} from "@/features/exam-taking/types/attempt.types"
import type { ProctorEvent } from "@/features/exam-taking/types/examProctor.types"

export interface StartAttemptPayload {
  firstName: string
  lastName: string
  phone: string
  grade: string
}

export const attemptService = {
  getPublicExam: (publicToken: string) =>
    apiClient.get<ApiResponse<PublicExam>>(`/public/exams/${publicToken}`).then((r) => r.data.data),

  startAttempt: (publicToken: string, payload: StartAttemptPayload) =>
    apiClient
      .post<ApiResponse<StartAttemptResponse>>(`/public/exams/${publicToken}/attempts`, payload)
      .then((r) => r.data.data),

  saveAnswer: (attemptId: string, examQuestionId: string, answer: QuestionAnswerValue, flagged?: boolean) =>
    apiClient.put(`/public/attempts/${attemptId}/answers`, { examQuestionId, answer, flagged }),

  submit: (attemptId: string) =>
    apiClient.post<ApiResponse<SubmitAttemptResponse>>(`/public/attempts/${attemptId}/submit`).then((r) => r.data.data),

  status: (attemptId: string) =>
    apiClient.get<ApiResponse<{ status: string; remainingSeconds: number }>>(`/public/attempts/${attemptId}/status`).then((r) => r.data.data),

  logProctorEvent: (attemptId: string, event: ProctorEvent) =>
    apiClient.post(`/public/attempts/${attemptId}/proctor-events`, {
      type: event.type,
      severity: event.severity,
      message: event.message,
      metadata: event.metadata,
    }),
}
