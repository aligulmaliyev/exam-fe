import { useRef } from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface TagChipInputProps {
  values: string[]
  onChange: (values: string[]) => void
  placeholder: string
  chipClassName?: string
  dashed?: boolean
}

export function TagChipInput({ values, onChange, placeholder, chipClassName, dashed }: TagChipInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div
      className={cn("flex flex-wrap gap-1.5 min-h-[38px] px-3 py-2 border rounded-md bg-background cursor-text", dashed && "border-dashed")}
      onClick={() => inputRef.current?.focus()}
    >
      {values.map((v) => (
        <span key={v} className={cn("inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full", chipClassName ?? "bg-brand-row-selected text-brand-secondary")}>
          {v}
          <button type="button" onClick={() => onChange(values.filter((x) => x !== v))}>
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        onKeyDown={(e) => {
          const target = e.currentTarget
          if ((e.key === "Enter" || e.key === ",") && target.value.trim()) {
            e.preventDefault()
            onChange([...new Set([...values, target.value.trim()])])
            target.value = ""
          }
        }}
        placeholder={values.length === 0 ? placeholder : ""}
        className="flex-1 min-w-[120px] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </div>
  )
}
