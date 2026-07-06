import { useCallback, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { attemptService } from "@/features/exam-taking/services/attempt.service"
import { useAttemptStore } from "@/stores/attemptStore"
import { useAttemptAnswers } from "./useAttemptAnswers"
import { useAttemptTimer } from "./useAttemptTimer"
import { useExamProctor } from "./useExamProctor"
import { useExamProctorEvents } from "./useExamProctorEvents"
import { PROCTOR_TEMPLATES } from "@/features/exam-taking/types/examProctor.types"
import type { ExamProctorConfig, ProctorEvent } from "@/features/exam-taking/types/examProctor.types"
import type { SubmitAttemptResponse } from "@/features/exam-taking/types/attempt.types"

export type QState = "not-visited" | "current" | "answered" | "flagged"
export type Phase = "loading" | "error" | "taking" | "result"

function secondsUntil(time: string | null): number {
  return Math.max(0, Math.floor((new Date(time ?? 0).getTime() - Date.now()) / 1000))
}

function resolveProctorConfig(raw: Record<string, unknown> | undefined): ExamProctorConfig {
  if (!raw || Object.keys(raw).length === 0) return PROCTOR_TEMPLATES.none
  return raw as unknown as ExamProctorConfig
}

export function useAttemptTakeState() {
  const { publicToken, attemptId } = useParams<{ publicToken: string; attemptId: string }>()
  const navigate = useNavigate()
  const { session, expiresAt, clearAttempt } = useAttemptStore()

  const [phase, setPhase] = useState<Phase>("loading")
  const [currentIdx, setCurrentIdx] = useState(0)
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [, setVisited] = useState<Set<string>>(new Set())
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [result, setResult] = useState<SubmitAttemptResponse | null>(null)

  const [violationCount, setViolationCount] = useState(0)
  const [showTabWarning, setShowTabWarning] = useState(false)
  const [showFullscreenRequired, setShowFullscreenRequired] = useState(false)
  const [showCalculator, setShowCalculator] = useState(false)
  const [showScratchpad, setShowScratchpad] = useState(false)

  const { answers, saveIndicator, handleAnswerChange, flagAnswer } = useAttemptAnswers(attemptId)

  const proctorConfig = resolveProctorConfig(session?.proctorConfig)

  const submitMutation = useMutation({
    mutationFn: () => attemptService.submit(attemptId as string),
  })

  // When an attempt starts (or the route moves to another one), take its state from the session
  const [startedAttemptId, setStartedAttemptId] = useState<string | undefined>(undefined)
  if (startedAttemptId !== attemptId) {
    setStartedAttemptId(attemptId)
    if (!session || session.attemptId !== attemptId) {
      setPhase("error")
    } else {
      setTimeLeft(secondsUntil(expiresAt))
      setPhase("taking")
    }
  }

  const questions = session?.questions ?? []
  const currentQuestion = questions[currentIdx]

  function goTo(idx: number) {
    if (idx === -1) {
      setShowSubmitModal(true)
      return
    }
    setCurrentIdx(idx)
  }

  function handleFlagToggle() {
    if (!currentQuestion) return
    const id = currentQuestion.examQuestionId
    setFlagged((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      flagAnswer(id, next.has(id))
      return next
    })
  }

  function getQState(idx: number): QState {
    const q = questions[idx]
    if (!q) return "not-visited"
    if (idx === currentIdx) return "current"
    if (flagged.has(q.examQuestionId)) return "flagged"
    const ans = answers[q.examQuestionId]
    if (ans && Object.keys(ans).length > 0) return "answered"
    return "not-visited"
  }

  function finishSubmit() {
    setShowSubmitModal(false)
    submitMutation.mutate(undefined, {
      onSuccess: (data) => {
        setResult(data)
        setPhase("result")
        clearAttempt()
      },
      onError: () => setPhase("error"),
    })
  }

  useAttemptTimer(phase === "taking" && timeLeft > 0, setTimeLeft, () => {
    if (phase === "taking") finishSubmit()
  })

  const handleViolation = useCallback(
    (event: ProctorEvent) => {
      if (event.severity !== "low") setViolationCount((prev) => prev + 1)
      if (event.type === "TAB_SWITCH" || event.type === "WINDOW_BLUR") setShowTabWarning(true)
      if (event.type === "FULLSCREEN_EXIT" && proctorConfig.requireFullscreen) setShowFullscreenRequired(true)
    },
    [proctorConfig.requireFullscreen],
  )

  function handleAutoSubmitViolation() {
    setShowSubmitModal(false)
    if (!attemptId) return
    submitMutation.mutate(undefined, {
      onSuccess: (data) => {
        setResult(data)
        setPhase("result")
        clearAttempt()
      },
    })
  }

  const { logEvent, tabSwitchCount } = useExamProctor({
    config: proctorConfig,
    attemptId: attemptId ?? null,
    onViolation: handleViolation,
    onAutoSubmit: handleAutoSubmitViolation,
    enabled: phase === "taking",
  })

  useExamProctorEvents({
    phase,
    currentIdx,
    currentQuestion,
    questions,
    answers,
    timeLeft,
    rapidAnswerMinSeconds: proctorConfig.rapidAnswerMinSeconds,
    logEvent,
    setVisited,
  })

  const answered = questions.filter((q) => {
    const a = answers[q.examQuestionId]
    return a && Object.keys(a).length > 0
  }).length
  const unanswered = questions.length - answered
  const flaggedCount = flagged.size

  return {
    publicToken,
    attemptId,
    phase,
    session,
    questions,
    currentIdx,
    currentQuestion,
    answers,
    flagged,
    timeLeft,
    saveIndicator,
    showSubmitModal,
    setShowSubmitModal,
    submitting: submitMutation.isPending,
    result,
    answered,
    unanswered,
    flaggedCount,
    proctorConfig,
    tabSwitchCount,
    violationCount,
    showTabWarning,
    setShowTabWarning,
    showFullscreenRequired,
    setShowFullscreenRequired,
    showCalculator,
    setShowCalculator,
    showScratchpad,
    setShowScratchpad,
    handleAnswerChange: (answer: Parameters<typeof handleAnswerChange>[1]) => currentQuestion && handleAnswerChange(currentQuestion.examQuestionId, answer),
    handleFlagToggle,
    goTo,
    getQState,
    handleSubmit: finishSubmit,
    navigate,
  }
}
