import { AlertTriangle } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { ProctorConfigValues } from "@/features/exams/schemas/examWizard.schema"
import { generateRulesText } from "@/features/exam-taking/types/examProctor.types"
import { ProctorToggle, CardHeader } from "./ProctoringCard"

interface Props {
  pc: ProctorConfigValues
  setField: <K extends keyof ProctorConfigValues>(field: K, value: ProctorConfigValues[K]) => void
}

export function ProctoringMonitoringSettings({ pc, setField }: Props) {
  const rules = generateRulesText(pc as unknown as Parameters<typeof generateRulesText>[0])

  return (
    <>
      <div className="border rounded-lg bg-card overflow-hidden">
        <CardHeader title="📊 Fəaliyyət monitorinqi" />
        <div className="px-4 divide-y">
          <ProctorToggle label="Fəaliyyət qeydiyyatı" description="Bütün pozuntu hadisələrini qeydə al" checked={pc?.enableActivityLog ?? false} onChange={(v) => setField("enableActivityLog", v)} />
          <ProctorToggle
            label="Fəaliyyətsizliyi aşkarla"
            description="İştirakçı müəyyən müddət hərəkətsiz qaldıqda qeydə al"
            checked={pc?.detectIdle ?? false}
            onChange={(v) => setField("detectIdle", v)}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Limit</span>
              <Input type="number" min={1} max={30} className="h-7 w-16 text-xs text-center" value={pc?.idleTimeoutMinutes ?? 2} onChange={(e) => setField("idleTimeoutMinutes", Number(e.target.value))} />
              <span className="text-xs text-muted-foreground">dəqiqə</span>
            </div>
          </ProctorToggle>
          <ProctorToggle
            label="Sürətli cavablandırmanı aşkarla"
            description="Sual çox tez cavablandırıldıqda qeydə al"
            checked={pc?.detectRapidAnswers ?? false}
            onChange={(v) => setField("detectRapidAnswers", v)}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Minimum</span>
              <Input type="number" min={1} max={60} className="h-7 w-16 text-xs text-center" value={pc?.rapidAnswerMinSeconds ?? 3} onChange={(e) => setField("rapidAnswerMinSeconds", Number(e.target.value))} />
              <span className="text-xs text-muted-foreground">saniyə</span>
            </div>
          </ProctorToggle>
          <ProctorToggle label="Etibarlılıq balı hesabla" description="Pozuntulara əsasən 0-100 arası etibarlılıq balı hesablanır" checked={pc?.calculateIntegrityScore ?? false} onChange={(v) => setField("calculateIntegrityScore", v)} />
        </div>
      </div>

      <div className="border rounded-lg bg-card overflow-hidden">
        <CardHeader title="📋 Qaydalar" />
        <div className="px-4 divide-y">
          <ProctorToggle
            label="İmtahandan əvvəl qaydaları göstər"
            description="İştirakçıya başlamazdan əvvəl qaydalar ekranı göstərilir"
            checked={pc?.showRulesBeforeExam ?? false}
            onChange={(v) => setField("showRulesBeforeExam", v)}
          >
            <ProctorToggle label="Qaydaların qəbulunu tələb et" description="İştirakçı davam etmək üçün qaydaları qəbul etməlidir" checked={pc?.requireRulesAcceptance ?? false} onChange={(v) => setField("requireRulesAcceptance", v)} />
          </ProctorToggle>
          <div className="py-3">
            <p className="text-sm font-medium mb-1">Əlavə qeyd</p>
            <p className="text-xs text-muted-foreground mb-2">İştirakçıya göstəriləcək əlavə bir qeyd (opsional)</p>
            <textarea
              placeholder="Məs. Kitab və qeydlərdən istifadə qadağandır"
              className="w-full resize-none text-xs border rounded-md p-2 h-16 bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              value={pc?.customRulesText ?? ""}
              onChange={(e) => setField("customRulesText", e.target.value || undefined)}
            />
          </div>
        </div>
      </div>

      <div className="border rounded-lg bg-card overflow-hidden">
        <CardHeader title="🛠 İcazə verilən vasitələr" />
        <div className="px-4 pb-3 divide-y">
          <ProctorToggle label="Kalkulyatora icazə ver" description="İştirakçı sadə kalkulyatordan istifadə edə bilər" checked={pc?.allowCalculator ?? false} onChange={(v) => setField("allowCalculator", v)} />
          <ProctorToggle label="Qaralama vərəqinə icazə ver" description="İştirakçı sərbəst qeydlər üçün qaralama vərəqindən istifadə edə bilər" checked={pc?.allowScratchpad ?? false} onChange={(v) => setField("allowScratchpad", v)} />
        </div>
      </div>

      {rules.length > 0 && (
        <div className="border rounded-lg bg-card overflow-hidden">
          <CardHeader title="👁 Aktiv qaydalar" />
          <div className="px-4 py-3 space-y-2">
            {rules.map((rule, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-xs">{rule}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
