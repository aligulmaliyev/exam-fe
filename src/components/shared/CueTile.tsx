import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type CueTileColor = "blue" | "green" | "orange" | "amber" | "red" | "purple" | "default"

const COLOR_MAP: Record<CueTileColor, string> = {
  blue:    "bg-brand-primary",
  green:   "bg-brand-success",
  orange:  "bg-brand-warning",
  amber:   "bg-amber-500",
  red:     "bg-brand-danger",
  purple:  "bg-brand-purple",
  default: "bg-muted-foreground/40",
}

interface CueTileProps {
  label: string
  value: string | number
  color?: CueTileColor
  /** "card" (default) — bordered card with large text; "compact" — inline pill with small bar */
  variant?: "card" | "compact"
  suffix?: string
  onClick?: () => void
  icon?: LucideIcon
  className?: string
}

export function CueTile({ label, value, color = "default", variant = "card", suffix, onClick, icon: Icon, className }: CueTileProps) {
  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded transition-colors text-left",
          onClick ? "hover:bg-muted/60 cursor-pointer" : "cursor-default",
          className
        )}
      >
        <div className={cn("w-1 h-5 rounded-full shrink-0", COLOR_MAP[color])} />
        <span className="text-lg font-semibold tabular-nums leading-none">
          {value}{suffix}
        </span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </button>
    )
  }

  return (
    <div
      className={cn(
        "flex items-center gap-3 p-3 bg-background border rounded-md transition-colors",
        onClick && "cursor-pointer hover:bg-muted/50",
        className
      )}
      onClick={onClick}
    >
      <div className={cn("w-1 h-10 rounded-full shrink-0", COLOR_MAP[color])} />
      <div className="min-w-0">
        <div className="text-2xl font-semibold leading-none">{value}{suffix}</div>
        <div className="text-xs text-muted-foreground mt-0.5 truncate">{label}</div>
      </div>
      {Icon && <Icon className="ml-auto h-4 w-4 text-muted-foreground shrink-0" />}
    </div>
  )
}

// ── CueGroup: container for a row of cue tiles ─────────────────────────────────

interface CueGroupProps {
  title?: string
  children: ReactNode
  className?: string
}

export function CueGroup({ title, children, className }: CueGroupProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {title && (
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-0.5">
          {title}
        </h3>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
        {children}
      </div>
    </div>
  )
}
