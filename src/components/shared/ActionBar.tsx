import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { Filter, PanelRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export interface ActionBarAction {
  label: string
  icon?: LucideIcon
  onClick: () => void
  variant?: "default" | "outline" | "ghost" | "destructive" | "secondary"
  disabled?: boolean
}

interface ActionBarProps {
  primaryActions?: ActionBarAction[]
  secondaryActions?: ActionBarAction[]
  utilityActions?: ReactNode
  title?: string
  filterCount?: number
  filterPaneOpen?: boolean
  onFilterToggle?: () => void
  factBoxOpen?: boolean
  onFactBoxToggle?: () => void
  className?: string
}

export function ActionBar({
  primaryActions,
  secondaryActions,
  utilityActions,
  title,
  filterCount = 0,
  filterPaneOpen,
  onFilterToggle,
  factBoxOpen,
  onFactBoxToggle,
  className,
}: ActionBarProps) {
  const factBoxHandler = onFactBoxToggle

  return (
    <div
      className={cn(
        "flex items-center gap-1 border-b bg-background px-4 py-2 shrink-0 flex-wrap",
        className
      )}
    >
      {title && (
        <span className="text-sm font-semibold text-foreground mr-2">{title}</span>
      )}

      {/* Primary actions */}
      {primaryActions?.map((action) => {
        const Icon = action.icon
        return (
          <Button
            key={action.label}
            size="sm"
            variant={action.variant ?? "default"}
            onClick={action.onClick}
            disabled={action.disabled}
            className={
              action.variant === undefined || action.variant === "default"
                ? "bg-brand-primary hover:bg-brand-primary-light text-white h-7 text-xs gap-1"
                : "h-7 text-xs gap-1"
            }
          >
            {Icon && <Icon className="w-3.5 h-3.5" aria-hidden="true" />}
            {action.label}
          </Button>
        )
      })}

      {/* Separator between primary and secondary */}
      {primaryActions &&
        primaryActions.length > 0 &&
        secondaryActions &&
        secondaryActions.length > 0 && (
          <Separator orientation="vertical" className="h-5 mx-1" />
        )}

      {/* Secondary actions */}
      {secondaryActions?.map((action) => {
        const Icon = action.icon
        return (
          <Button
            key={action.label}
            size="sm"
            variant={action.variant ?? "ghost"}
            onClick={action.onClick}
            disabled={action.disabled}
            className="h-7 text-xs gap-1"
          >
            {Icon && <Icon className="w-3.5 h-3.5" aria-hidden="true" />}
            {action.label}
          </Button>
        )
      })}

      <div className="flex-1" />

      {/* Utility actions (custom right-side content) */}
      {utilityActions}

      {/* Filter toggle */}
      {onFilterToggle && (
        <Button
          size="sm"
          variant={filterPaneOpen ? "secondary" : "ghost"}
          onClick={onFilterToggle}
          className="h-7 text-xs gap-1 relative"
        >
          <Filter className="w-3.5 h-3.5" aria-hidden="true" />
          Filtrlər
          {filterCount > 0 && (
            <span className="ml-1 min-w-4.5 h-4.5 text-[10px] font-bold bg-brand-primary text-white rounded-full flex items-center justify-center px-1">
              {filterCount}
            </span>
          )}
        </Button>
      )}

      {/* FactBox toggle */}
      {factBoxHandler !== undefined && (
        <Button
          size="sm"
          variant={factBoxOpen ? "secondary" : "ghost"}
          onClick={factBoxHandler}
          className="h-7 w-7 p-0"
          aria-label="Məlumat paneli"
        >
          <PanelRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
