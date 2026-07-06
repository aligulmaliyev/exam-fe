import { cn } from "@/lib/utils"
import type { ExamProctorConfig } from "@/features/exam-taking/types/examProctor.types"

interface ProctorWarningBarProps {
  proctorConfig: ExamProctorConfig
  tabSwitchCount: number
  violationCount: number
}

export function ProctorWarningBar({ proctorConfig, tabSwitchCount, violationCount }: ProctorWarningBarProps) {
  if (proctorConfig.template === "none") return null

  const tabRatio = proctorConfig.detectTabSwitch && proctorConfig.maxTabSwitchWarnings > 0 ? tabSwitchCount / proctorConfig.maxTabSwitchWarnings : 0
  const isHighRisk = tabRatio >= 0.7 || violationCount >= 5
  const hasViolations = violationCount > 0 || tabSwitchCount > 0

  return (
    <div
      className={cn(
        "shrink-0 flex items-center gap-3 px-4 py-1 text-xs border-b transition-colors",
        hasViolations
          ? isHighRisk
            ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-400"
            : "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-400"
          : "bg-muted/30 border-border text-muted-foreground",
      )}
      role="status"
      aria-live="polite"
    >
      {proctorConfig.detectTabSwitch && (
        <span className="font-medium">
          Tab: {tabSwitchCount}/{proctorConfig.maxTabSwitchWarnings}
        </span>
      )}
      {violationCount > 0 && <span>{violationCount} pozuntu qeydə alındı</span>}
      {proctorConfig.enableActivityLog && (
        <span className="flex items-center gap-1 ml-auto">
          <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isHighRisk ? "bg-red-500" : "bg-green-500")} />
          Qeydə alınır
        </span>
      )}
    </div>
  )
}
