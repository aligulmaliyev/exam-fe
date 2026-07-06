import { flexRender, type ColumnDef, type Row, type RowModel } from "@tanstack/react-table"

import { Skeleton } from "@/components/ui/skeleton"
import { TableBody, TableCell, TableRow } from "@/components/ui/table"
import { EmptyState } from "@/components/shared/EmptyState"

interface DataTableBodyProps<TData, TValue> {
  isLoading?: boolean
  rowModel: RowModel<TData>
  columns: ColumnDef<TData, TValue>[]
  emptyTitle: string
  emptyDescription?: string
  emptyIcon: string
  onRowClick?: (row: Row<TData>) => void
}

export function DataTableBody<TData, TValue>({ isLoading, rowModel, columns, emptyTitle, emptyDescription, emptyIcon, onRowClick }: DataTableBodyProps<TData, TValue>) {
  return (
    <TableBody aria-busy={isLoading} aria-label={isLoading ? "Yüklənir..." : undefined}>
      {isLoading ? (
        Array.from({ length: 5 }).map((_, i) => (
          <TableRow key={i} aria-hidden="true">
            {columns.map((_, j) => (
              <TableCell key={j}><Skeleton className="h-4 w-full" /></TableCell>
            ))}
          </TableRow>
        ))
      ) : rowModel.rows.length > 0 ? (
        rowModel.rows.map((row) => (
          <TableRow
            key={row.id}
            className={`hover:bg-brand-row-selected/50 transition-colors ${onRowClick ? "cursor-pointer" : ""}`}
            onClick={() => onRowClick?.(row)}
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id} className="py-3 px-3">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={columns.length} className="p-0">
            <EmptyState icon={emptyIcon} title={emptyTitle} description={emptyDescription} />
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  )
}
