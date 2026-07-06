import { ShieldAlert } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { cn } from "@/lib/utils"
import { useAttemptDetail, useProctorReport } from "@/features/exams/hooks/useExamAttempts"
import { AttemptQuestionReviewCard } from "@/features/exams/components/AttemptQuestionReviewCard"

function integrityColor(score: number) {
  if (score >= 80) return "text-brand-success"
  if (score >= 50) return "text-amber-600"
  return "text-brand-danger"
}

interface AttemptDetailDialogProps {
  examId: string
  attemptId: string | null
  onOpenChange: (open: boolean) => void
}

export function AttemptDetailDialog({ examId, attemptId, onOpenChange }: AttemptDetailDialogProps) {
  const { data, isLoading } = useAttemptDetail(examId, attemptId ?? undefined)
  const { data: report } = useProctorReport(examId, attemptId ?? undefined)

  return (
    <Dialog open={!!attemptId} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {data ? `${data.participantFirstName} ${data.participantLastName} — cəhd təfərrüatı` : "Cəhd təfərrüatı"}
          </DialogTitle>
        </DialogHeader>

        {isLoading && <LoadingScreen />}

        {data && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 rounded-lg border p-3 text-sm sm:grid-cols-4">
              <div>
                <p className="text-xs text-muted-foreground">Telefon</p>
                <p className="font-medium">{data.participantPhone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Sinif</p>
                <p className="font-medium">{data.participantGrade}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Nəticə</p>
                <p className="font-medium">
                  {data.score ?? "-"} / {data.maxScore ?? "-"} ({data.percentage ?? "-"}%)
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <p className="font-medium">{data.passed === null ? "-" : data.passed ? "Keçib" : "Keçməyib"}</p>
              </div>
            </div>

            {data.integrityScore !== null && (
              <div className="rounded-lg border p-3">
                <div className="mb-2 flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-semibold">Proktorinq hesabatı</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Etibarlılıq balı</p>
                    <p className={cn("font-semibold", integrityColor(data.integrityScore ?? 100))}>{data.integrityScore}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tab dəyişimi</p>
                    <p className="font-medium">{data.tabSwitchCount ?? 0}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Kopyalama cəhdi</p>
                    <p className="font-medium">{report?.copyAttemptCount ?? 0}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Bayraq sayı</p>
                    <p className="font-medium">{report?.flagCount ?? 0}</p>
                  </div>
                </div>
                {report && report.suspiciousBehaviors.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t pt-2">
                    {report.suspiciousBehaviors.map((behavior, i) => (
                      <li key={i} className="text-xs text-muted-foreground">
                        • {behavior}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="flex flex-col gap-3">
              {data.questions.map((q, idx) => (
                <AttemptQuestionReviewCard key={q.examQuestionId} examId={examId} attemptId={attemptId as string} index={idx} question={q} />
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
