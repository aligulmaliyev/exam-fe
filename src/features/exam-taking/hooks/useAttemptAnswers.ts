import { useCallback, useRef, useState } from "react"
import { attemptService } from "@/features/exam-taking/services/attempt.service"
import type { QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"

export function useAttemptAnswers(attemptId: string | undefined) {
  const [answers, setAnswers] = useState<Record<string, QuestionAnswerValue>>({})
  const [saveIndicator, setSaveIndicator] = useState(false)
  const saveTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())
  const saveIndicatorTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scheduleAutoSave = useCallback(
    (examQuestionId: string, answer: QuestionAnswerValue, flagged?: boolean) => {
      const existing = saveTimers.current.get(examQuestionId)
      if (existing) clearTimeout(existing)
      const timer = setTimeout(() => {
        saveTimers.current.delete(examQuestionId)
        if (attemptId) {
          attemptService.saveAnswer(attemptId, examQuestionId, answer, flagged).catch(() => {})
          setSaveIndicator(true)
          if (saveIndicatorTimer.current) clearTimeout(saveIndicatorTimer.current)
          saveIndicatorTimer.current = setTimeout(() => setSaveIndicator(false), 2000)
        }
      }, 600)
      saveTimers.current.set(examQuestionId, timer)
    },
    [attemptId],
  )

  function handleAnswerChange(examQuestionId: string, answer: QuestionAnswerValue) {
    setAnswers((prev) => ({ ...prev, [examQuestionId]: answer }))
    scheduleAutoSave(examQuestionId, answer)
  }

  function flagAnswer(examQuestionId: string, isFlagged: boolean) {
    if (attemptId) attemptService.saveAnswer(attemptId, examQuestionId, answers[examQuestionId] ?? {}, isFlagged).catch(() => {})
  }

  return { answers, saveIndicator, handleAnswerChange, flagAnswer }
}
