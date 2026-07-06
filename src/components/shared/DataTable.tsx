import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type Row,
  type SortingState,
} from "@tanstack/react-table"
import { useState } from "react"
import type { ReactNode } from "react"

import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DataTablePagination } from "@/components/shared/DataTablePagination"
import { DataTableToolbar } from "@/components/shared/DataTableToolbar"
import { DataTableBody } from "@/components/shared/DataTableBody"
import type { Pagination } from "@/types/api"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  pagination?: Pagination
  isLoading?: boolean
  searchColumn?: string
  searchPlaceholder?: string
  filters?: {
    column: string
    placeholder: string
    options: { label: string; value: string }[]
  }[]
  actions?: ReactNode
  emptyTitle?: string
  emptyDescription?: string
  emptyIcon?: string
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
  onSearchChange?: (value: string) => void
  onRowClick?: (row: Row<TData>) => void
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pagination,
  isLoading,
  searchColumn,
  searchPlaceholder,
  filters,
  actions,
  emptyTitle,
  emptyDescription,
  emptyIcon = "Inbox",
  onPageChange,
  onPageSizeChange,
  onSearchChange,
  onRowClick,
}: DataTableProps<TData, TValue>) {
  const resolvedEmptyTitle = emptyTitle ?? "Məlumat yoxdur"
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: !!pagination,
    pageCount: pagination?.totalPages ?? -1,
  })

  const hasToolbar = !!searchColumn || !!filters?.length || !!actions

  return (
    <div className="space-y-2">
      {hasToolbar && (
        <DataTableToolbar
          table={table}
          searchColumn={searchColumn}
          searchPlaceholder={searchPlaceholder}
          filters={filters}
          actions={actions}
          onSearchChange={onSearchChange}
        />
      )}

      <div className="rounded-lg border bg-background overflow-hidden overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/30 hover:bg-muted/30 border-b">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground py-3 px-3 whitespace-nowrap"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <DataTableBody
            isLoading={isLoading} rowModel={table.getRowModel()} columns={columns}
            emptyTitle={resolvedEmptyTitle} emptyDescription={emptyDescription} emptyIcon={emptyIcon}
            onRowClick={onRowClick}
          />
        </Table>
      </div>

      {(data.length > 0 || pagination) && (
        <DataTablePagination
          table={table}
          pagination={pagination}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  )
}
