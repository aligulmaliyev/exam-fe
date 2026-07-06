import type { ReactNode } from "react"
import { Switch } from "@/components/ui/switch"

export function ProctorToggle({
  label,
  description,
  checked,
  onChange,
  children,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
  children?: ReactNode
}) {
  return (
    <div className="py-3 border-b last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <span className="text-sm font-medium">{label}</span>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
        <Switch checked={checked} onCheckedChange={onChange} className="shrink-0 mt-0.5" />
      </div>
      {checked && children && <div className="mt-3 ml-4 pl-3 border-l-2 border-primary/20 space-y-2">{children}</div>}
    </div>
  )
}

export function CardHeader({ title }: { title: string }) {
  return (
    <div className="px-4 py-3 border-b bg-muted/40">
      <h3 className="text-sm font-semibold">{title}</h3>
    </div>
  )
}
