import { Fragment } from "react"
import { ArrowLeft, ChevronRight, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export const STEPS = ["Məlumat", "Suallar", "Tənzimləmələr", "Proktorinq", "Nəzərdən keçir"] as const

interface WizardNavProps {
  step: number
  maxReachedStep: number
  saving: boolean
  onBack: () => void
  onStepClick: (idx: number) => void
  onSaveDraft: () => void
}

export function WizardNav({ step, maxReachedStep, saving, onBack, onStepClick, onSaveDraft }: WizardNavProps) {
  return (
    <div className="flex items-center gap-1 px-4 py-2 border-b bg-background shrink-0">
      <button type="button" onClick={onBack} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mr-2 shrink-0">
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Geri</span>
      </button>

      <Separator orientation="vertical" className="h-5 mr-2 shrink-0" />

      <div className="flex items-center gap-0.5 overflow-x-auto flex-1 min-w-0">
        {STEPS.map((label, idx) => (
          <Fragment key={idx}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />}
            <button
              type="button"
              disabled={idx > maxReachedStep}
              onClick={() => idx <= maxReachedStep && onStepClick(idx)}
              className={cn(
                "px-2 py-1 rounded text-xs font-medium transition-colors shrink-0 whitespace-nowrap",
                step === idx
                  ? "bg-brand-primary text-white"
                  : idx <= maxReachedStep
                    ? "text-brand-secondary-light hover:bg-brand-row-selected cursor-pointer"
                    : "text-muted-foreground cursor-default",
              )}
            >
              <span className="sm:hidden">{idx + 1}</span>
              <span className="hidden sm:inline">
                {idx + 1}. {label}
              </span>
            </button>
          </Fragment>
        ))}
      </div>

      <Button type="button" variant="ghost" size="sm" className="h-7 text-xs gap-1 shrink-0" onClick={onSaveDraft} disabled={saving}>
        <Save className="h-3.5 w-3.5 sm:mr-1" />
        <span className="hidden sm:inline">{saving ? "Saxlanılır..." : "Qaralama saxla"}</span>
      </Button>
    </div>
  )
}
