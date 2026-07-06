import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// ── PageTabs ──────────────────────────────────────────────────────────────────

interface PageTabsProps {
  children: ReactNode
  defaultValue: string
  value?: string
  onValueChange?: (value: string) => void
  className?: string
}

export function PageTabs({ children, defaultValue, value, onValueChange, className }: PageTabsProps) {
  return (
    <Tabs
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      className={cn("w-full", className)}
    >
      {children}
    </Tabs>
  )
}

// ── PageTabsList ──────────────────────────────────────────────────────────────

interface PageTabsListProps {
  children: ReactNode
  className?: string
}

export function PageTabsList({ children, className }: PageTabsListProps) {
  return (
    <TabsList
      className={cn(
        "w-full justify-start bg-transparent border-b rounded-none p-0 h-auto gap-0 overflow-x-auto scrollbar-none",
        className
      )}
    >
      {children}
    </TabsList>
  )
}

// ── PageTabsTrigger ───────────────────────────────────────────────────────────

interface PageTabsTriggerProps {
  value: string
  children: ReactNode
  badge?: number
  className?: string
}

export function PageTabsTrigger({ value, children, badge, className }: PageTabsTriggerProps) {
  return (
    <TabsTrigger
      value={value}
      className={cn(
        "relative rounded-none bg-transparent shadow-none",
        "px-4 py-2.5 text-sm font-medium text-muted-foreground",
        "border-b-2 border-transparent",
        "data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none",
        "hover:text-foreground transition-colors",
        "shrink-0",
        className
      )}
    >
      {children}
      {badge !== undefined && (
        <span className="ml-1.5 text-xs text-muted-foreground">({badge})</span>
      )}
    </TabsTrigger>
  )
}

// ── PageTabsContent ───────────────────────────────────────────────────────────

interface PageTabsContentProps {
  value: string
  children: ReactNode
  className?: string
}

export function PageTabsContent({ value, children, className }: PageTabsContentProps) {
  return (
    <TabsContent
      value={value}
      className={cn("mt-0 pt-4 focus-visible:outline-none focus-visible:ring-0", className)}
    >
      {children}
    </TabsContent>
  )
}
