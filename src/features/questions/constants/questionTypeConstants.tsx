import type React from "react"
import {
  ArrowLeftRight,
  ArrowUpDown,
  CheckSquare,
  CircleDot,
  FileText,
  MessageSquare,
  TextCursorInput,
  ToggleLeft,
} from "lucide-react"
import type { Difficulty, QuestionType } from "@/features/questions/types/question.types"
import { QUESTION_TYPE_LABELS, DIFFICULTY_LABELS } from "@/features/questions/types/question.types"

export const TYPE_COLORS: Record<QuestionType, string> = {
  MCQ: "bg-blue-100 text-blue-700",
  MULTI_SELECT: "bg-indigo-100 text-indigo-700",
  TRUE_FALSE: "bg-teal-100 text-teal-700",
  FILL_BLANK: "bg-orange-100 text-orange-700",
  SHORT_ANSWER: "bg-purple-100 text-purple-700",
  ESSAY: "bg-pink-100 text-pink-700",
  MATCHING: "bg-cyan-100 text-cyan-700",
  ORDERING: "bg-lime-100 text-lime-700",
}

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  EASY: "bg-green-100 text-green-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  HARD: "bg-red-100 text-red-700",
}

export const DIFFICULTY_ACTIVE_CLASSES: Record<Difficulty, string> = {
  EASY: "bg-green-50 border-green-400 text-green-700",
  MEDIUM: "bg-yellow-50 border-yellow-400 text-yellow-700",
  HARD: "bg-red-50 border-red-400 text-red-700",
}

const TYPE_ICONS: Record<QuestionType, React.ReactNode> = {
  MCQ: <CircleDot className="w-4 h-4" />,
  MULTI_SELECT: <CheckSquare className="w-4 h-4" />,
  TRUE_FALSE: <ToggleLeft className="w-4 h-4" />,
  FILL_BLANK: <TextCursorInput className="w-4 h-4" />,
  SHORT_ANSWER: <MessageSquare className="w-4 h-4" />,
  ESSAY: <FileText className="w-4 h-4" />,
  MATCHING: <ArrowLeftRight className="w-4 h-4" />,
  ORDERING: <ArrowUpDown className="w-4 h-4" />,
}

export function getTypeConfig() {
  return (Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((type) => ({
    type,
    label: QUESTION_TYPE_LABELS[type],
    icon: TYPE_ICONS[type],
  }))
}

export function getDifficultyOptions() {
  return (Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((d) => ({
    d,
    label: DIFFICULTY_LABELS[d],
    activeClass: DIFFICULTY_ACTIVE_CLASSES[d],
  }))
}

export function generateId() {
  return `opt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}
