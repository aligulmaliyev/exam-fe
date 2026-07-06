export type ExamStatus = "DRAFT" | "PUBLISHED" | "CLOSED" | "ARCHIVED"

export interface ExamQuestionItem {
  examQuestionId: string
  questionId: string
  type: string
  text: string
  points: number
  orderIndex: number
}

export interface Exam {
  id: string
  title: string
  description: string | null
  durationMinutes: number
  passMark: number
  status: ExamStatus
  publicToken: string | null
  shuffleQuestions: boolean
  shuffleOptions: boolean
  showResultToParticipant: boolean
  questionCount: number
  totalPoints: number
  createdAt: string
  attemptCount: number
}

export interface ExamDetail extends Exam {
  proctorConfig: Record<string, unknown>
  questions: ExamQuestionItem[]
}

export interface ExamPayload {
  title: string
  description?: string | null
  durationMinutes: number
  passMark: number
  shuffleQuestions?: boolean
  shuffleOptions?: boolean
  showResultToParticipant?: boolean
  proctorConfig?: Record<string, unknown>
  questionIds: string[]
}

export const EXAM_STATUS_LABELS: Record<ExamStatus, string> = {
  DRAFT: "Qaralama",
  PUBLISHED: "Dərc edilib",
  CLOSED: "Bağlıdır",
  ARCHIVED: "Arxivləşdirilib",
}
