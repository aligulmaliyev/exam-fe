import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ListPageLayoutProps {
  actionBar: ReactNode
  filterPane?: ReactNode
  factBox?: ReactNode
  filterOpen?: boolean
  factBoxOpen?: boolean
  children: ReactNode
  className?: string
}

export function ListPageLayout({
  actionBar,
  filterPane,
  factBox,
  filterOpen = false,
  factBoxOpen = false,
  children,
  className,
}: ListPageLayoutProps) {
  return (
    <div className={cn("flex flex-col h-full", className)}>
      {actionBar}
      <div className="flex flex-1 overflow-hidden relative">
        {/* FilterPane: overlay on mobile, inline on md+ */}
        {filterOpen && filterPane && (
          <>
            {/* Mobile overlay backdrop */}
            <div className="md:hidden absolute inset-0 bg-black/30 z-10" />
            {/* FilterPane panel — absolute on mobile, relative on desktop */}
            <div className="absolute md:relative z-20 h-full md:h-auto md:z-auto">
              {filterPane}
            </div>
          </>
        )}
        <div className="flex-1 overflow-auto p-4 md:p-6">{children}</div>
        {factBoxOpen && factBox}
      </div>
    </div>
  )
}
