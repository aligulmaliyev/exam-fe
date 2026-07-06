import { cn } from "@/lib/utils"
import { GRADE_EXCELLENT, GRADE_GOOD, GRADE_PASSING } from "@/lib/constants"

interface ScoreBadgeProps {
  score: number
  total?: number
  className?: string
}

export function ScoreBadge({ score, total, className }: ScoreBadgeProps) {
  const pct = total ? Math.round((score / total) * 100) : score

  const colorClass =
    pct < GRADE_PASSING
      ? "bg-red-100 text-red-700"
      : pct < GRADE_GOOD
        ? "bg-yellow-100 text-yellow-700"
        : pct < GRADE_EXCELLENT
          ? "bg-green-100 text-green-700"
          : "bg-emerald-100 text-emerald-700"

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-semibold",
        colorClass,
        className
      )}
    >
      {total ? `${score}/${total}` : `${pct}%`}
    </span>
  )
}
