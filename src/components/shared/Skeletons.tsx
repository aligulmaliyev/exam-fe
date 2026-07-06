import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

// ── Table skeleton ─────────────────────────────────────────────────────────────

interface TableSkeletonProps {
  rows?: number
  cols?: number
  className?: string
}

export function TableSkeleton({ rows = 5, cols = 4, className }: TableSkeletonProps) {
  return (
    <div role="status" aria-label="Yüklənir..." className={cn("border rounded-md overflow-hidden", className)}>
      <div className="flex gap-4 px-4 py-3 bg-muted/50 border-b">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-3 flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 px-4 py-3.5 border-b last:border-0">
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} className={cn("h-4 flex-1", j === 0 ? "max-w-[180px]" : "")} />
          ))}
        </div>
      ))}
    </div>
  )
}

// ── Card grid skeleton ─────────────────────────────────────────────────────────

interface CardGridSkeletonProps {
  count?: number
  cols?: 2 | 3 | 4
  className?: string
}

export function CardGridSkeleton({ count = 6, cols = 3, className }: CardGridSkeletonProps) {
  const gridClass = { 2: "grid-cols-1 md:grid-cols-2", 3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3", 4: "grid-cols-1 md:grid-cols-2 xl:grid-cols-4" }[cols]
  return (
    <div className={cn("grid gap-4", gridClass, className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="border rounded-lg p-4 space-y-3 bg-card">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-md shrink-0" />
            <div className="space-y-1.5 flex-1 min-w-0">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-5 w-14 rounded-full" />
            <Skeleton className="h-5 w-14 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Stat cards skeleton ────────────────────────────────────────────────────────

interface StatCardSkeletonProps {
  count?: number
  className?: string
}

export function StatCardsSkeleton({ count = 4, className }: StatCardSkeletonProps) {
  return (
    <div className={cn("grid grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="border rounded-lg p-4 bg-card space-y-2">
          <div className="flex items-center justify-between">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-4 rounded" />
          </div>
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-2.5 w-24" />
        </div>
      ))}
    </div>
  )
}

// ── CueTiles skeleton ──────────────────────────────────────────────────────────

interface CueTilesSkeletonProps {
  count?: number
  className?: string
}

export function CueTilesSkeleton({ count = 4, className }: CueTilesSkeletonProps) {
  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 bg-background border rounded-md">
          <Skeleton className="w-1 h-10 rounded-full shrink-0" />
          <div className="min-w-0 space-y-1.5">
            <Skeleton className="h-6 w-10" />
            <Skeleton className="h-2.5 w-16" />
          </div>
        </div>
      ))}
    </div>
  )
}

// ── FactBox skeleton ───────────────────────────────────────────────────────────

interface FactBoxSkeletonProps {
  rows?: number
  className?: string
}

export function FactBoxSkeleton({ rows = 5, className }: FactBoxSkeletonProps) {
  return (
    <div className={cn("space-y-4 p-4", className)}>
      <Skeleton className="h-5 w-2/3" />
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <Skeleton className="h-3 w-16 shrink-0" />
            <Skeleton className="h-3 w-24" />
          </div>
        ))}
      </div>
      <div className="border-t pt-4 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Re-export page-level skeletons for backward compatibility ──────────────────
export { DetailSkeleton, ListPageSkeleton, DashboardSkeleton, FormSkeleton } from "./PageSkeletons"
