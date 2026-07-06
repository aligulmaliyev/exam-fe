import type { ReactNode } from "react"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FilterPaneProps {
  open: boolean
  onToggle: () => void
  children: ReactNode
  filterCount?: number
  className?: string
}

export function FilterPane({
  open,
  onToggle,
  children,
  filterCount = 0,
  className,
}: FilterPaneProps) {
  return (
    <div
      className={cn(
        "shrink-0 overflow-hidden transition-all duration-200 border-r bg-card",
        open ? "w-55" : "w-0",
        className
      )}
    >
      <div className="w-55 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2.5 border-b">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Filtrlər
            {filterCount > 0 && (
              <span className="ml-1.5 text-[10px] font-bold bg-brand-primary text-white rounded-full px-1.5 py-0.5">
                {filterCount}
              </span>
            )}
          </span>
          <button
            onClick={onToggle}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Filtr panelini bağla"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Filter content */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          {children}
        </div>
      </div>
    </div>
  )
}

// ── Filter section sub-component ───────────────────────────────────────────────

interface FilterSectionProps {
  label: string
  children: ReactNode
}

export function FilterSection({ label, children }: FilterSectionProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      {children}
    </div>
  )
}

// ── Filter option (clickable item) ─────────────────────────────────────────────

interface FilterOptionProps {
  label: string
  active?: boolean
  onClick: () => void
}

export function FilterOption({ label, active, onClick }: FilterOptionProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left text-xs px-2 py-1.5 rounded transition-colors",
        active
          ? "bg-brand-primary text-white font-medium"
          : "text-foreground hover:bg-muted"
      )}
    >
      {label}
    </button>
  )
}

// ── Clear filters button ───────────────────────────────────────────────────────

interface FilterClearProps {
  onClear: () => void
}

export function FilterClear({ onClear }: FilterClearProps) {
  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={onClear}
      className="w-full h-7 text-xs text-muted-foreground hover:text-foreground justify-start px-2"
    >
      Filtri sıfırla
    </Button>
  )
}
