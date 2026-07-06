import { useCallback, useEffect, useRef } from "react"
import { toast } from "sonner"
import type { ExamProctorConfig, ProctorEvent } from "@/features/exam-taking/types/examProctor.types"
import { PROCTOR_TEMPLATES } from "@/features/exam-taking/types/examProctor.types"
import { useExamLockdown } from "./useExamLockdown"
import { useExamActivityLog } from "./useExamActivityLog"
import { attemptService } from "@/features/exam-taking/services/attempt.service"

interface UseExamProctorParams {
  config: ExamProctorConfig
  attemptId: string | null
  onViolation?: (event: ProctorEvent) => void
  onAutoSubmit?: () => void
  enabled: boolean
}

interface UseExamProctorResult {
  events: ProctorEvent[]
  tabSwitchCount: number
  logEvent: (event: Omit<ProctorEvent, "id">) => void
}

export function useExamProctor({ config, attemptId, onViolation, onAutoSubmit, enabled }: UseExamProctorParams): UseExamProctorResult {
  const { logEvent, events, tabSwitchCount } = useExamActivityLog()

  const onViolationRef = useRef(onViolation)
  const onAutoSubmitRef = useRef(onAutoSubmit)
  const tabCountRef = useRef(0)

  useEffect(() => {
    onViolationRef.current = onViolation
    onAutoSubmitRef.current = onAutoSubmit
  })

  const handleViolation = useCallback(
    (event: ProctorEvent) => {
      logEvent(event)
      onViolationRef.current?.(event)

      if (event.severity === "medium") {
        toast.warning(event.message, { duration: 3000 })
      } else if (event.severity === "high" || event.severity === "critical") {
        toast.error(event.message, { duration: 5000 })
      }

      if (attemptId && config.enableActivityLog) {
        void attemptService.logProctorEvent(attemptId, event)
      }

      if (event.type === "TAB_SWITCH" && config.detectTabSwitch) {
        tabCountRef.current += 1
        if (tabCountRef.current >= config.maxTabSwitchWarnings && config.tabSwitchAction === "auto_submit") {
          setTimeout(() => onAutoSubmitRef.current?.(), 100)
        }
      }
    },
    [logEvent, config.enableActivityLog, config.detectTabSwitch, config.maxTabSwitchWarnings, config.tabSwitchAction, attemptId],
  )

  useExamLockdown(enabled ? config : PROCTOR_TEMPLATES.none, handleViolation)

  return { events, tabSwitchCount, logEvent }
}
