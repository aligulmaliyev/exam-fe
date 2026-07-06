import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface FactBoxItemProps {
  label: string
  value: ReactNode
  icon?: ReactNode
  onClick?: () => void
}

export function FactBoxItem({ label, value, icon, onClick }: FactBoxItemProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-2 text-xs",
        onClick && "cursor-pointer hover:underline"
      )}
      onClick={onClick}
    >
      <span className="text-muted-foreground shrink-0 flex items-center gap-1">
        {icon}
        {label}
      </span>
      <span className="text-right font-medium break-all">{value}</span>
    </div>
  )
}
