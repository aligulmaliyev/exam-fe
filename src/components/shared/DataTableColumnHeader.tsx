import type { Column } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"

interface DataTableColumnHeaderProps<TData, TValue> {
  column: Column<TData, TValue>
  title: string
  className?: string
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={className}>{title}</div>
  }

  return (
    <button
      type="button"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      className={cn(
        "inline-flex items-center gap-1 uppercase tracking-wider text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors",
        className
      )}
    >
      {title}
      {column.getIsSorted() === "desc" ? (
        <ArrowDown className="w-3 h-3" aria-hidden="true" />
      ) : column.getIsSorted() === "asc" ? (
        <ArrowUp className="w-3 h-3" aria-hidden="true" />
      ) : (
        <ChevronsUpDown className="w-3 h-3 opacity-40" aria-hidden="true" />
      )}
    </button>
  )
}
