import { useWatch } from "react-hook-form"
import type { Control, UseFormSetValue } from "react-hook-form"
import { Shield, ShieldOff, ShieldCheck, ShieldAlert, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ExamWizardValues, ProctorConfigValues } from "@/features/exams/schemas/examWizard.schema"
import { PROCTOR_TEMPLATES, type ProctorTemplate } from "@/features/exam-taking/types/examProctor.types"
import { ProctoringBehaviorSettings } from "./ProctoringBehaviorSettings"
import { ProctoringMonitoringSettings } from "./ProctoringMonitoringSettings"

interface StepProctoringProps {
  control: Control<ExamWizardValues>
  setValue: UseFormSetValue<ExamWizardValues>
}

const TEMPLATE_CARDS: Array<{
  value: ProctorTemplate
  label: string
  desc: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
  iconClass: string
}> = [
  { value: "none", label: "Nəzarətsiz", desc: "Heç bir məhdudiyyət yoxdur", icon: ShieldOff, activeClass: "border-gray-400 bg-gray-50 dark:bg-gray-900/20", iconClass: "text-gray-400" },
  { value: "basic", label: "Əsas", desc: "Yalnız vaxt idarəsi", icon: Shield, activeClass: "border-blue-500 bg-blue-50 dark:bg-blue-950/20", iconClass: "text-blue-500" },
  { value: "standard", label: "Standart", desc: "Tövsiyə olunan tənzimləmə", icon: ShieldCheck, activeClass: "border-amber-500 bg-amber-50 dark:bg-amber-950/20", iconClass: "text-amber-500" },
  { value: "strict", label: "Sərt", desc: "Maksimum nəzarət", icon: ShieldAlert, activeClass: "border-red-500 bg-red-50 dark:bg-red-950/20", iconClass: "text-red-500" },
  { value: "custom", label: "Xüsusi", desc: "Özünüz tənzimləyin", icon: Settings, activeClass: "border-purple-500 bg-purple-50 dark:bg-purple-950/20", iconClass: "text-purple-500" },
]

export function StepProctoring({ control, setValue }: StepProctoringProps) {
  const pc = useWatch({ control, name: "proctorConfig" })
  const currentTemplate = pc?.template ?? "none"

  function onTemplateSelect(template: ProctorTemplate) {
    if (template === "custom") {
      setValue("proctorConfig.template", "custom")
      return
    }
    const preset = PROCTOR_TEMPLATES[template]
    if (preset) setValue("proctorConfig", preset as unknown as ProctorConfigValues)
  }

  function setField<K extends keyof ProctorConfigValues>(field: K, value: ProctorConfigValues[K]) {
    setValue(`proctorConfig.${field}` as Parameters<typeof setValue>[0], value as never)
    setValue("proctorConfig.template", "custom")
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="max-w-[680px] mx-auto space-y-5">
        <div>
          <p className="text-sm font-semibold text-foreground mb-3">Nəzarət şablonu seçin</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
            {TEMPLATE_CARDS.map((tc) => {
              const Icon = tc.icon
              const isActive = currentTemplate === tc.value
              return (
                <button
                  key={tc.value}
                  type="button"
                  onClick={() => onTemplateSelect(tc.value)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 text-center transition-all hover:opacity-80",
                    isActive ? tc.activeClass : "border-border hover:border-muted-foreground/40",
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive ? tc.iconClass : "text-muted-foreground")} />
                  <span className={cn("text-xs font-semibold", isActive ? tc.iconClass : "text-foreground")}>{tc.label}</span>
                  <span className="text-[10px] text-muted-foreground leading-tight">{tc.desc}</span>
                </button>
              )
            })}
          </div>
        </div>

        {currentTemplate === "none" ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3 text-center border rounded-lg bg-muted/20">
            <ShieldOff className="w-12 h-12 text-muted-foreground/30" />
            <p className="text-sm font-medium text-muted-foreground">Nəzarətsiz rejim</p>
            <p className="text-xs text-muted-foreground max-w-xs">Bu imtahanda heç bir proktorinq məhdudiyyəti tətbiq edilməyəcək.</p>
          </div>
        ) : (
          <>
            <ProctoringBehaviorSettings pc={pc as ProctorConfigValues} setField={setField} />
            <ProctoringMonitoringSettings pc={pc as ProctorConfigValues} setField={setField} />
          </>
        )}
      </div>
    </div>
  )
}
