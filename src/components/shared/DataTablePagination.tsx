import type { Table } from "@tanstack/react-table"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Pagination } from "@/types/api"

interface DataTablePaginationProps<TData> {
  table: Table<TData>
  pagination?: Pagination
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
}

export function DataTablePagination<TData>({
  table,
  pagination,
  onPageChange,
  onPageSizeChange,
}: DataTablePaginationProps<TData>) {
  const pageSize = table.getState().pagination.pageSize
  const pageIndex = table.getState().pagination.pageIndex

  const total = pagination?.total ?? table.getFilteredRowModel().rows.length
  const totalPages = Math.max(1, pagination?.totalPages ?? table.getPageCount())
  const from = pageIndex * pageSize + 1
  const to = Math.min(from + pageSize - 1, total)

  return (
    <div className="flex items-center justify-between px-1 py-2">
      <p className="text-sm text-muted-foreground">
        Göstərilir{" "}
        <span className="font-medium text-foreground">
          {from}–{to}
        </span>{" "}
        / <span className="font-medium text-foreground">{total}</span>
      </p>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground hidden sm:block">Səhifədə:</p>
          <Select
            value={String(pageSize)}
            onValueChange={(v) => {
              table.setPageSize(Number(v))
              onPageSizeChange?.(Number(v))
            }}
          >
            <SelectTrigger className="h-8 w-16">
              <SelectValue>{pageSize}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {[10, 20, 50, 100].map((s) => (
                <SelectItem key={s} value={String(s)}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            aria-label="Birinci səhifə"
            onClick={() => {
              table.setPageIndex(0)
              onPageChange?.(1)
            }}
            disabled={!table.getCanPreviousPage() && !pagination?.hasPrev}
          >
            <ChevronsLeft className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            aria-label="Əvvəlki səhifə"
            onClick={() => {
              table.previousPage()
              onPageChange?.(pageIndex)
            }}
            disabled={!table.getCanPreviousPage() && !pagination?.hasPrev}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </Button>

          <span className="text-sm px-2">
            <span className="font-medium">{pageIndex + 1}</span>
            <span className="text-muted-foreground"> / {totalPages}</span>
          </span>

          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            aria-label="Növbəti səhifə"
            onClick={() => {
              table.nextPage()
              onPageChange?.(pageIndex + 2)
            }}
            disabled={!table.getCanNextPage() && !pagination?.hasNext}
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            aria-label="Son səhifə"
            onClick={() => {
              table.setPageIndex(totalPages - 1)
              onPageChange?.(totalPages)
            }}
            disabled={!table.getCanNextPage() && !pagination?.hasNext}
          >
            <ChevronsRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  )
}
