import { useEffect, useLayoutEffect, useRef } from "react"
import type { ProctorEvent } from "@/features/exam-taking/types/examProctor.types"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"
import type { Phase } from "./useAttemptTakeState"

interface UseExamProctorEventsProps {
  phase: Phase
  currentIdx: number
  currentQuestion: AttemptQuestion | undefined
  questions: AttemptQuestion[]
  answers: Record<string, QuestionAnswerValue>
  timeLeft: number
  rapidAnswerMinSeconds: number | undefined
  logEvent: (event: ProctorEvent) => void
  setVisited: (fn: (prev: Set<string>) => Set<string>) => void
}

export function useExamProctorEvents({
  phase,
  currentIdx,
  currentQuestion,
  questions,
  answers,
  timeLeft,
  rapidAnswerMinSeconds,
  logEvent,
  setVisited,
}: UseExamProctorEventsProps) {
  const logEventRef = useRef(logEvent)
  useLayoutEffect(() => {
    logEventRef.current = logEvent
  })

  const lastQuestionTimeRef = useRef<number>(0)
  const prevQuestionIdxRef = useRef<number>(0)

  useEffect(() => {
    if (currentQuestion) setVisited((prev) => new Set([...prev, currentQuestion.examQuestionId]))
  }, [currentQuestion, setVisited])

  useEffect(() => {
    if (phase === "taking") {
      logEventRef.current({ type: "EXAM_STARTED", message: "İmtahana başlanıldı", timestamp: new Date().toISOString(), severity: "low" })
      lastQuestionTimeRef.current = Date.now()
    }
  }, [phase])

  useEffect(() => {
    if (phase === "taking" && timeLeft === 300) {
      logEventRef.current({ type: "TIME_WARNING", message: "5 dəqiqə qaldı", timestamp: new Date().toISOString(), severity: "low" })
    }
  }, [timeLeft, phase])

  useEffect(() => {
    if (phase !== "taking" || !currentQuestion) return
    const elapsed = (Date.now() - lastQuestionTimeRef.current) / 1000
    const prevIdx = prevQuestionIdxRef.current
    const rapidThreshold = rapidAnswerMinSeconds ?? 3
    if (prevIdx !== currentIdx && elapsed < rapidThreshold && elapsed > 0.1) {
      const prevQ = questions[prevIdx]
      if (prevQ && answers[prevQ.examQuestionId] && Object.keys(answers[prevQ.examQuestionId]).length > 0) {
        logEventRef.current({
          type: "RAPID_ANSWERS",
          message: `Sual ${prevIdx + 1} ${elapsed.toFixed(1)} saniyəyə cavablandırıldı`,
          timestamp: new Date().toISOString(),
          severity: "medium",
          metadata: { questionIdx: prevIdx, seconds: elapsed },
        })
      }
    }
    logEventRef.current({
      type: "QUESTION_VIEWED",
      message: `Sual ${currentIdx + 1} baxıldı`,
      timestamp: new Date().toISOString(),
      severity: "low",
      metadata: { questionIdx: currentIdx },
    })
    prevQuestionIdxRef.current = currentIdx
    lastQuestionTimeRef.current = Date.now()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, phase, currentQuestion, rapidAnswerMinSeconds])

  useEffect(() => {
    if (phase !== "taking") return
    let idleTimer: ReturnType<typeof setTimeout>
    const resetIdle = () => {
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        logEventRef.current({ type: "IDLE_DETECTED", message: "Fəaliyyətsizlik aşkarlandı", timestamp: new Date().toISOString(), severity: "medium" })
      }, 120_000)
    }
    window.addEventListener("mousemove", resetIdle)
    window.addEventListener("keydown", resetIdle)
    window.addEventListener("click", resetIdle)
    resetIdle()
    return () => {
      clearTimeout(idleTimer)
      window.removeEventListener("mousemove", resetIdle)
      window.removeEventListener("keydown", resetIdle)
      window.removeEventListener("click", resetIdle)
    }
  }, [phase])
}
