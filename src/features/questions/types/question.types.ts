export type QuestionType =
  | "MCQ"
  | "MULTI_SELECT"
  | "TRUE_FALSE"
  | "FILL_BLANK"
  | "SHORT_ANSWER"
  | "ESSAY"
  | "MATCHING"
  | "ORDERING"

export type Difficulty = "EASY" | "MEDIUM" | "HARD"

export interface QuestionOption {
  id: string
  text: string
}

export interface Question {
  id: string
  type: QuestionType
  difficulty: Difficulty
  text: string
  points: number
  options: QuestionOption[] | null
  correctAnswer: Record<string, unknown> | null
  explanation: string | null
  tags: string[] | null
  subject: string | null
  active: boolean
}

/** Shared shape for the create/edit form's react-hook-form register(), so sub-components agree on one type. */
export interface QuestionFormFieldValues {
  type: QuestionType
  difficulty: Difficulty
  text: string
  points: number
  subject?: string
  explanation?: string
}

export interface QuestionPayload {
  type: QuestionType
  difficulty: Difficulty
  text: string
  points: number
  options: QuestionOption[] | null
  correctAnswer: Record<string, unknown> | null
  explanation: string | null
  subject: string | null
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  MCQ: "Tək seçimli (MCQ)",
  MULTI_SELECT: "Çox seçimli",
  TRUE_FALSE: "Doğru/Yanlış",
  FILL_BLANK: "Boşluq doldurma",
  SHORT_ANSWER: "Qısa cavab",
  ESSAY: "Esse",
  MATCHING: "Uyğunlaşdırma",
  ORDERING: "Sıralama",
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  EASY: "Asan",
  MEDIUM: "Orta",
  HARD: "Çətin",
}
