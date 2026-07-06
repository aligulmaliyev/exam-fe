import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface CueTileGroupProps {
  title: string
  children: ReactNode
  className?: string
}

export function CueTileGroup({ title, children, className }: CueTileGroupProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground px-0.5">
        {title}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{children}</div>
    </div>
  )
}
