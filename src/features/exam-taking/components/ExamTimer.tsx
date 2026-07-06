import { Clock } from "lucide-react"
import { cn } from "@/lib/utils"

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

interface ExamTimerProps {
  timeRemaining: number
}

export function ExamTimer({ timeRemaining }: ExamTimerProps) {
  const state = timeRemaining > 300 ? "normal" : timeRemaining > 60 ? "warning" : "danger"
  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-1 rounded-md font-mono text-sm font-semibold transition-all select-none",
        state === "normal" && "bg-white/10 text-white",
        state === "warning" && "bg-yellow-400/25 text-yellow-200",
        state === "danger" && "bg-red-500/30 text-red-300 animate-pulse",
      )}
    >
      <Clock className="h-3.5 w-3.5 shrink-0" />
      {formatTime(timeRemaining)}
    </div>
  )
}
