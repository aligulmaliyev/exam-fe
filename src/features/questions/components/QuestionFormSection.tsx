import type { ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuestionFormSectionProps {
  title: ReactNode
  isOpen: boolean
  onToggle: () => void
  children: ReactNode
}

export function QuestionFormSection({ title, isOpen, onToggle, children }: QuestionFormSectionProps) {
  return (
    <div className="border rounded-lg overflow-hidden bg-card">
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "w-full flex items-center justify-between px-4 py-3 text-left transition-colors",
          isOpen ? "bg-brand-primary/5 border-b" : "hover:bg-muted/50",
        )}
      >
        <span className="text-sm font-semibold">{title}</span>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0", isOpen && "rotate-180")} />
      </button>
      {isOpen && children}
    </div>
  )
}
