import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const DIM = "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700"
const GRN = "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800"
const RED = "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800"
const YLW = "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800"
const BLU = "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800"
const ORG = "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800"

const DOT_COLORS: Record<string, string> = {
  GRN: "bg-green-500",
  RED: "bg-red-500",
  YLW: "bg-yellow-500",
  BLU: "bg-blue-500",
  ORG: "bg-orange-500",
  DIM: "bg-gray-400",
}

const STATUS_COLORS: Record<string, { bg: string; dot: string }> = {
  active: { bg: GRN, dot: DOT_COLORS.GRN },
  inactive: { bg: DIM, dot: DOT_COLORS.DIM },
  DRAFT: { bg: YLW, dot: DOT_COLORS.YLW },
  PUBLISHED: { bg: GRN, dot: DOT_COLORS.GRN },
  ARCHIVED: { bg: DIM, dot: DOT_COLORS.DIM },
  CLOSED: { bg: DIM, dot: DOT_COLORS.DIM },
  IN_PROGRESS: { bg: BLU, dot: DOT_COLORS.BLU },
  SUBMITTED: { bg: ORG, dot: DOT_COLORS.ORG },
  AUTO_SUBMITTED: { bg: ORG, dot: DOT_COLORS.ORG },
  GRADED: { bg: GRN, dot: DOT_COLORS.GRN },
  EXPIRED: { bg: RED, dot: DOT_COLORS.RED },
  true: { bg: GRN, dot: DOT_COLORS.GRN },
  false: { bg: DIM, dot: DOT_COLORS.DIM },
}

const STATUS_LABELS: Record<string, string> = {
  active: "Aktiv",
  inactive: "Deaktiv",
  DRAFT: "Qaralama",
  PUBLISHED: "Dərc edilib",
  ARCHIVED: "Arxivləşib",
  CLOSED: "Bağlı",
  IN_PROGRESS: "Davam edir",
  SUBMITTED: "Göndərilib",
  AUTO_SUBMITTED: "Avtomatik göndərilib",
  GRADED: "Qiymətləndirilib",
  EXPIRED: "Vaxtı bitib",
  true: "Aktiv",
  false: "Deaktiv",
}

function getStatusLabel(key: string): string {
  return STATUS_LABELS[key] ?? key
}

interface StatusBadgeProps {
  status: string | boolean
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const key = String(status)
  const color = STATUS_COLORS[key] ?? { bg: DIM, dot: DOT_COLORS.DIM }

  return (
    <Badge
      variant="outline"
      className={cn("font-medium text-xs border gap-1.5", color.bg, className)}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", color.dot)} aria-hidden="true" />
      {getStatusLabel(key)}
    </Badge>
  )
}
