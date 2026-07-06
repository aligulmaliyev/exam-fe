import type { Table } from "@tanstack/react-table"
import { X } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/shared/SearchInput"

interface FilterOption {
  label: string
  value: string
}

interface FilterConfig {
  column: string
  placeholder: string
  options: FilterOption[]
}

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  searchColumn?: string
  searchPlaceholder?: string
  filters?: FilterConfig[]
  actions?: ReactNode
  onSearchChange?: (value: string) => void
}

export function DataTableToolbar<TData>({
  table,
  searchColumn,
  searchPlaceholder,
  filters,
  actions,
  onSearchChange,
}: DataTableToolbarProps<TData>) {
  const resolvedPlaceholder = searchPlaceholder ?? "Axtar..."

  const isFiltered: boolean =
    table.getState().columnFilters.length > 0 ||
    Boolean(searchColumn && table.getColumn(searchColumn)?.getFilterValue())

  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2 flex-1 flex-wrap">
        {searchColumn && (
          <SearchInput
            className="w-64"
            placeholder={resolvedPlaceholder}
            value={(table.getColumn(searchColumn)?.getFilterValue() as string) ?? ""}
            onChange={(v) => {
              table.getColumn(searchColumn)?.setFilterValue(v)
              onSearchChange?.(v)
            }}
          />
        )}

        {filters?.map((f) => {
          const col = table.getColumn(f.column)
          const value = col?.getFilterValue() as string | undefined
          return (
            <div key={f.column} className="flex flex-wrap gap-1">
              {f.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => col?.setFilterValue(value === opt.value ? undefined : opt.value)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                    value === opt.value
                      ? "bg-brand-secondary text-white border-brand-secondary"
                      : "bg-background text-muted-foreground border-border hover:border-brand-secondary hover:text-brand-secondary"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )
        })}

        {isFiltered && (
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-muted-foreground"
            onClick={() => {
              table.resetColumnFilters()
              onSearchChange?.("")
            }}
          >
            <X className="w-3 h-3 mr-1" />
            Hamısını təmizlə
          </Button>
        )}
      </div>

      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  )
}
