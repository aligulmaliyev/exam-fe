import { useState } from "react"
import { type DragEndEvent } from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"
import type { UseFormReturn } from "react-hook-form"
import type { ExamWizardValues } from "@/features/exams/schemas/examWizard.schema"
import type { Question } from "@/features/questions/types/question.types"

interface UseExamQuestionManagerProps {
  form: UseFormReturn<ExamWizardValues>
  editModeQuestions: Question[]
  poolQuestions: Question[]
}

export function useExamQuestionManager({ form, editModeQuestions, poolQuestions }: UseExamQuestionManagerProps) {
  const [examQuestionOrder, setExamQuestionOrder] = useState<string[]>([])
  const [questionPointsOverride, setQuestionPointsOverride] = useState<Record<string, number>>({})

  const watchedQuestionIds = form.watch("questionIds")
  const allKnown = [...editModeQuestions, ...poolQuestions]
  const examQuestions = examQuestionOrder.map((qid) => allKnown.find((q) => q.id === qid)).filter((q): q is Question => !!q)
  const totalPoints = examQuestions.reduce((sum, q) => sum + (questionPointsOverride[q.id] ?? q.points), 0)

  function addToExam(questions: Question[]) {
    const currentIds = form.getValues("questionIds")
    const newQuestions = questions.filter((q) => !currentIds.includes(q.id))
    if (newQuestions.length === 0) return
    const newIds = [...currentIds, ...newQuestions.map((q) => q.id)]
    form.setValue("questionIds", newIds)
    setExamQuestionOrder(newIds)
    setQuestionPointsOverride((prev) => {
      const next = { ...prev }
      for (const q of newQuestions) {
        if (next[q.id] === undefined) next[q.id] = q.points
      }
      return next
    })
  }

  function removeFromExam(qid: string) {
    const newIds = watchedQuestionIds.filter((id) => id !== qid)
    form.setValue("questionIds", newIds)
    setExamQuestionOrder(newIds)
    setQuestionPointsOverride((prev) => {
      const next = { ...prev }
      delete next[qid]
      return next
    })
  }

  function togglePoolQuestion(q: Question) {
    if (watchedQuestionIds.includes(q.id)) removeFromExam(q.id)
    else addToExam([q])
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = examQuestionOrder.indexOf(String(active.id))
    const newIndex = examQuestionOrder.indexOf(String(over.id))
    const newOrder = arrayMove(examQuestionOrder, oldIndex, newIndex)
    setExamQuestionOrder(newOrder)
    form.setValue("questionIds", newOrder)
  }

  return {
    examQuestionOrder,
    setExamQuestionOrder,
    questionPointsOverride,
    setQuestionPointsOverride,
    examQuestions,
    totalPoints,
    addToExam,
    removeFromExam,
    togglePoolQuestion,
    handleDragEnd,
  }
}
