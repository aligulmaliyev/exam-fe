import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { TableSkeleton } from "./Skeletons"
import { CueTilesSkeleton } from "./Skeletons"

// ── Detail page skeleton ───────────────────────────────────────────────────────

interface DetailSkeletonProps {
  sections?: number
  className?: string
}

export function DetailSkeleton({ sections = 3, className }: DetailSkeletonProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="px-6 py-4 border-b space-y-2 bg-card">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl shrink-0" />
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-64" />
          </div>
        </div>
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
      </div>
      {Array.from({ length: sections }).map((_, i) => (
        <div key={i} className="border rounded-lg bg-card overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b bg-muted/30">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-6 rounded-full ml-1" />
          </div>
        </div>
      ))}
    </div>
  )
}

// ── List page skeleton ─────────────────────────────────────────────────────────

interface ListPageSkeletonProps {
  hasFilters?: boolean
  rows?: number
  className?: string
}

export function ListPageSkeleton({ hasFilters = true, rows = 6, className }: ListPageSkeletonProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between gap-3 px-6 py-3 border-b bg-card">
        <Skeleton className="h-7 w-36" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24 rounded-md" />
          <Skeleton className="h-8 w-8 rounded-md" />
        </div>
      </div>
      {hasFilters && (
        <div className="flex items-center gap-2 px-4">
          <Skeleton className="h-8 w-64 rounded-md" />
          <Skeleton className="h-8 w-28 rounded-md" />
          <Skeleton className="h-8 w-28 rounded-md" />
        </div>
      )}
      <div className="px-4">
        <TableSkeleton rows={rows} cols={5} />
      </div>
    </div>
  )
}

// ── Dashboard skeleton ─────────────────────────────────────────────────────────

export function DashboardSkeleton() {
  return (
    <div className="p-6 space-y-6">
      <div className="border-b pb-4 space-y-1.5">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="h-3 w-32" />
      </div>
      <CueTilesSkeleton count={4} />
      <CueTilesSkeleton count={3} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="border rounded-lg bg-card p-4 space-y-3">
          <Skeleton className="h-4 w-32" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-3 items-center">
              <Skeleton className="h-3 w-10 shrink-0" />
              <Skeleton className="h-8 w-px shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-3.5 w-3/4" />
                <Skeleton className="h-2.5 w-1/2" />
              </div>
            </div>
          ))}
        </div>
        <div className="border rounded-lg bg-card p-4 space-y-3">
          <Skeleton className="h-4 w-28" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <Skeleton className="h-3.5 flex-1 mr-4" />
              <Skeleton className="h-5 w-12 rounded-full shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Form skeleton ──────────────────────────────────────────────────────────────

interface FormSkeletonProps {
  fields?: number
  className?: string
}

export function FormSkeleton({ fields = 4, className }: FormSkeletonProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-1.5">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-9 w-full rounded-md" />
        </div>
      ))}
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-9 w-20 rounded-md" />
        <Skeleton className="h-9 w-20 rounded-md" />
      </div>
    </div>
  )
}
