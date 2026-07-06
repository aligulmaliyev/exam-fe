export type QuestionType =
  | "MCQ"
  | "MULTI_SELECT"
  | "TRUE_FALSE"
  | "FILL_BLANK"
  | "SHORT_ANSWER"
  | "ESSAY"
  | "MATCHING"
  | "ORDERING"

export interface QuestionOption {
  id: string
  text: string
}

export interface AttemptQuestion {
  examQuestionId: string
  type: QuestionType
  text: string
  points: number
  options: QuestionOption[] | null
  matchingLeftItems: string[] | null
  matchingRightItems: string[] | null
}

export interface PublicExam {
  id: string
  title: string
  description: string | null
  durationMinutes: number
  questionCount: number
  totalPoints: number
}

export interface StartAttemptResponse {
  attemptId: string
  attemptToken: string
  expiresAt: string
  examTitle: string
  durationMinutes: number
  questions: AttemptQuestion[]
  proctorConfig: Record<string, unknown>
}

export interface SubmitAttemptResponse {
  status: string
  showResult: boolean
  score: number
  maxScore: number
  percentage: number
  passed: boolean
}

/** Per-question-type answer payload shapes — mirror AutoGradeHelper on the backend exactly. */
export type QuestionAnswerValue = {
  selectedOptionId?: string
  selectedOptionIds?: string[]
  value?: boolean
  blanks?: { index: number; value: string }[]
  pairs?: { left: string; right: string }[]
  order?: string[]
  text?: string
}
