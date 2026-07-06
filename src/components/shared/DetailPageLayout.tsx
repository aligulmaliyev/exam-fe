import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface DetailPageLayoutProps {
  header: ReactNode
  factBox?: ReactNode
  factBoxOpen?: boolean
  children: ReactNode
  className?: string
}

export function DetailPageLayout({
  header,
  factBox,
  factBoxOpen = false,
  children,
  className,
}: DetailPageLayoutProps) {
  return (
    <div className={cn("flex flex-col h-full -m-6", className)}>
      {header}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-auto p-4 md:p-6 space-y-2">{children}</div>
        {factBoxOpen && factBox}
      </div>
    </div>
  )
}
