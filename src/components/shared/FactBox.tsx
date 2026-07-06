import type { ReactNode } from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

interface FactBoxProps {
  title: string
  children: ReactNode
  open: boolean
  onClose: () => void
  className?: string
}

export function FactBox({ title, children, open, onClose, className }: FactBoxProps) {
  return (
    <aside
      aria-label={title}
      aria-hidden={!open}
      className={cn(
        "shrink-0 overflow-hidden transition-all duration-200 border-l bg-card",
        open ? "w-[280px]" : "w-0",
        className
      )}
    >
      <div className="w-[280px] h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2.5 border-b bg-muted/30 shrink-0">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground truncate">{title}</span>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground shrink-0 ml-2"
            aria-label="Bağla"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </aside>
  )
}

// ── FactBoxSection: a labeled section inside the FactBox ───────────────────────

interface FactBoxSectionProps {
  title?: string
  children: ReactNode
}

export function FactBoxSection({ title, children }: FactBoxSectionProps) {
  return (
    <div className="px-3 py-3 border-b last:border-b-0">
      {title && (
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          {title}
        </p>
      )}
      <div className="space-y-1.5">{children}</div>
    </div>
  )
}

// ── FactBoxRow: a label + value row inside FactBoxSection ──────────────────────

interface FactBoxRowProps {
  label: string
  value: ReactNode
  /** Optional override for the row container, e.g. `"grid grid-cols-[90px_1fr]"` */
  className?: string
}

export function FactBoxRow({ label, value, className }: FactBoxRowProps) {
  return (
    <div className={cn("flex items-start justify-between gap-2", className)}>
      <span className="text-xs text-muted-foreground shrink-0">{label}</span>
      <span className="text-xs font-medium text-right">{value}</span>
    </div>
  )
}
