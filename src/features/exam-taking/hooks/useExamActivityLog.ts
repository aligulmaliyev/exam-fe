import { useCallback, useMemo, useState } from "react"
import type { ProctorEvent } from "@/features/exam-taking/types/examProctor.types"

export function useExamActivityLog() {
  const [events, setEvents] = useState<ProctorEvent[]>([])
  const [tabSwitchCount, setTabSwitchCount] = useState(0)

  const logEvent = useCallback(
    (event: Omit<ProctorEvent, "id">) => {
      const fullEvent: ProctorEvent = { ...event, id: crypto.randomUUID() }
      setEvents((prev) => [...prev, fullEvent])
      if (event.type === "TAB_SWITCH") {
        setTabSwitchCount((prev) => prev + 1)
      }
    },
    [],
  )

  const integrityScore = useMemo(() => {
    let score = 100
    events.forEach((e) => {
      switch (e.severity) {
        case "critical": score -= 25; break
        case "high": score -= 15; break
        case "medium": score -= 5; break
        case "low": score -= 2; break
      }
    })
    return Math.max(0, Math.min(100, score))
  }, [events])

  return { logEvent, events, tabSwitchCount, integrityScore }
}
