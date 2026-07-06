import { useEffect, useLayoutEffect, useRef } from "react"
import type { ExamProctorConfig, ProctorEvent } from "@/features/exam-taking/types/examProctor.types"
import {
  applyTabSwitchPolicy,
  applyCopyPastePolicy,
  applyRightClickPolicy,
  applyKeyboardShortcutsPolicy,
  applyTextSelectionPolicy,
  applyDevToolsPolicy,
  applyFullscreenPolicy,
  applyPrintBlockPolicy,
} from "@/features/exam-taking/lockdown/policies"

export function useExamLockdown(settings: ExamProctorConfig, onViolation: (event: ProctorEvent) => void) {
  const onViolationRef = useRef(onViolation)
  const settingsRef = useRef(settings)
  useLayoutEffect(() => {
    onViolationRef.current = onViolation
    settingsRef.current = settings
  })

  useEffect(() => {
    const s = settingsRef.current
    if (s.template === "none") return

    const report = (event: Omit<ProctorEvent, "id">) => onViolationRef.current(event as ProctorEvent)

    const cleanups = [
      applyTabSwitchPolicy(s, report),
      applyCopyPastePolicy(s, report),
      applyRightClickPolicy(s, report),
      applyKeyboardShortcutsPolicy(s, report),
      applyTextSelectionPolicy(s),
      applyDevToolsPolicy(s, report),
      applyFullscreenPolicy(s, report),
      applyPrintBlockPolicy(s, report),
    ]

    return () => cleanups.forEach((cleanup) => cleanup?.())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.template])
}
