import type { ReactNode } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export interface SelectOption {
  value: string
  label: ReactNode
}

interface LabeledSelectProps {
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  className?: string
  disabled?: boolean
}

export function LabeledSelect({
  value,
  onChange,
  options,
  placeholder,
  className,
  disabled,
}: LabeledSelectProps) {
  const resolvedPlaceholder = placeholder ?? "Seçin"
  const selectedLabel = options.find((o) => o.value === value)?.label

  return (
    <Select value={value} onValueChange={(v: string | null) => onChange(v ?? "")} disabled={disabled}>
      <SelectTrigger className={className}>
        <SelectValue>
          {selectedLabel ?? resolvedPlaceholder}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
