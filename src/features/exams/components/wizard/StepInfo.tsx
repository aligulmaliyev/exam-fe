import type { UseFormRegister, UseFormSetValue, UseFormWatch, FieldErrors } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { ExamWizardValues } from "@/features/exams/schemas/examWizard.schema"

interface StepInfoProps {
  register: UseFormRegister<ExamWizardValues>
  watch: UseFormWatch<ExamWizardValues>
  setValue: UseFormSetValue<ExamWizardValues>
  errors: FieldErrors<ExamWizardValues>
}

export function StepInfo({ register, watch, setValue, errors }: StepInfoProps) {
  const passMark = watch("passMark")

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="max-w-[600px] mx-auto space-y-4">
        <div className="border rounded-lg bg-card overflow-hidden">
          <div className="px-4 py-3 border-b bg-muted/40">
            <h2 className="text-sm font-semibold">İmtahan haqqında</h2>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs text-muted-foreground font-medium block mb-1">Başlıq</label>
              <Input placeholder="Məs. Kimya sınaq imtahanı" className="h-9 text-sm" {...register("title")} />
              {errors.title && <p className="text-xs text-destructive mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="text-xs text-muted-foreground font-medium block mb-1">Təsvir (opsional)</label>
              <Textarea rows={3} placeholder="İmtahan haqqında qısa məlumat..." {...register("description")} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs text-muted-foreground font-medium block mb-1">Müddət (dəqiqə)</label>
                <Input type="number" min={5} max={300} className="h-9 text-sm" {...register("durationMinutes", { valueAsNumber: true })} />
                {errors.durationMinutes && <p className="text-xs text-destructive mt-1">{errors.durationMinutes.message}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs text-muted-foreground font-medium">Keçid balı</label>
                  <span className="text-sm font-bold text-brand-primary">{passMark}%</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  step={1}
                  value={passMark}
                  onChange={(e) => setValue("passMark", Number(e.target.value))}
                  className="w-full h-2 accent-brand-secondary cursor-pointer mt-2.5"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground -mt-1">
                  <span>1%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
