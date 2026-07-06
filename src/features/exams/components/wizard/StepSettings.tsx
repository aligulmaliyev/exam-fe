import type { UseFormSetValue, UseFormWatch } from "react-hook-form"
import { Switch } from "@/components/ui/switch"
import type { ExamWizardValues } from "@/features/exams/schemas/examWizard.schema"

interface StepSettingsProps {
  watch: UseFormWatch<ExamWizardValues>
  setValue: UseFormSetValue<ExamWizardValues>
}

export function StepSettings({ watch, setValue }: StepSettingsProps) {
  const rows: { key: keyof ExamWizardValues; label: string; description: string }[] = [
    { key: "shuffleQuestions", label: "Sualları qarışdır", description: "Hər iştirakçıya suallar fərqli sırada göstərilir" },
    { key: "shuffleOptions", label: "Cavab variantlarını qarışdır", description: "Hər iştirakçıya variantlar fərqli sırada göstərilir" },
    { key: "showResultToParticipant", label: "Nəticəni iştirakçıya göstər", description: "İmtahan bitdikdən sonra iştirakçı öz balını görə bilər" },
  ]

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="max-w-[600px] mx-auto space-y-4">
        <div className="border rounded-lg bg-card overflow-hidden">
          <div className="px-4 py-3 border-b bg-muted/40">
            <h2 className="text-sm font-semibold">İmtahan tənzimləmələri</h2>
          </div>
          <div className="divide-y">
            {rows.map(({ key, label, description }) => (
              <div key={key} className="flex items-center justify-between gap-4 px-4 py-3">
                <div className="flex-1">
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
                </div>
                <Switch checked={watch(key) as boolean} onCheckedChange={(checked) => setValue(key, checked)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
