import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"
import type { Difficulty, QuestionOption, QuestionPayload, QuestionType } from "@/features/questions/types/question.types"

interface BaseFormValues {
  type: QuestionType
  difficulty: Difficulty
  text: string
  points: number
  subject?: string
  explanation?: string
}

export function buildQuestionPayload(values: BaseFormValues, answer: QuestionAnswerState): QuestionPayload {
  let options: QuestionOption[] | null = answer.options
  let correctAnswer: Record<string, unknown> = {}

  switch (values.type) {
    case "MCQ":
      correctAnswer = { correctOptionId: answer.correctOptionId }
      break
    case "MULTI_SELECT":
      correctAnswer = { correctOptionIds: answer.correctOptionIds }
      break
    case "TRUE_FALSE":
      options = null
      correctAnswer = { correct: answer.correctBoolean }
      break
    case "FILL_BLANK":
      options = null
      correctAnswer = {
        blanks: answer.blanks.map((b) => ({
          index: b.index,
          answers: b.answers.split(",").map((a) => a.trim()).filter(Boolean),
          caseSensitive: b.caseSensitive,
        })),
      }
      break
    case "SHORT_ANSWER":
      options = null
      correctAnswer = { keywords: answer.keywords, minWords: answer.minWords }
      break
    case "ESSAY":
      options = null
      correctAnswer = { rubric: answer.rubric, minWords: answer.minWords, maxWords: answer.maxWords }
      break
    case "MATCHING":
      options = null
      correctAnswer = { pairs: answer.pairs, distractors: answer.distractors }
      break
    case "ORDERING":
      options = answer.orderItems
      correctAnswer = { correctOrder: answer.orderItems.map((o) => o.id) }
      break
  }

  return {
    type: values.type,
    difficulty: values.difficulty,
    text: values.text,
    points: values.points,
    subject: values.subject || null,
    explanation: values.explanation || null,
    options,
    correctAnswer,
  }
}
