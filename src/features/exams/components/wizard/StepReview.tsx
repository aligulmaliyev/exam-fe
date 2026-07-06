import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS, type Difficulty, type Question, type QuestionType } from "@/features/questions/types/question.types"

interface StepReviewProps {
  examQuestions: Question[]
  questionPointsOverride: Record<string, number>
  totalPoints: number
  title: string
  durationMinutes: number
  passMark: number
  shuffleQuestions: boolean
  shuffleOptions: boolean
  showResultToParticipant: boolean
  onPublish: () => void
  onSaveDraft: () => void
  saving: boolean
  publishing: boolean
}

export function StepReview({
  examQuestions,
  questionPointsOverride,
  totalPoints,
  title,
  durationMinutes,
  passMark,
  shuffleQuestions,
  shuffleOptions,
  showResultToParticipant,
  onPublish,
  onSaveDraft,
  saving,
  publishing,
}: StepReviewProps) {
  const typeCounts = examQuestions.reduce<Partial<Record<QuestionType, number>>>((acc, q) => {
    acc[q.type] = (acc[q.type] ?? 0) + 1
    return acc
  }, {})
  const easyCnt = examQuestions.filter((q) => q.difficulty === "EASY").length
  const mediumCnt = examQuestions.filter((q) => q.difficulty === "MEDIUM").length
  const hardCnt = examQuestions.filter((q) => q.difficulty === "HARD").length

  const settingRows: { label: string; on: boolean }[] = [
    { label: "Sualları qarışdır", on: shuffleQuestions },
    { label: "Cavab variantlarını qarışdır", on: shuffleOptions },
    { label: "Nəticəni iştirakçıya göstər", on: showResultToParticipant },
  ]

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="max-w-[800px] mx-auto space-y-4">
        <div className="border rounded-lg bg-card overflow-hidden">
          <div className="px-4 py-3 border-b bg-muted/40">
            <h2 className="text-sm font-semibold">Xülasə</h2>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <p className="text-base font-semibold">{title || "—"}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Müddət: {durationMinutes} dəqiqə · Keçid balı: {passMark}%
              </p>
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Suallar</p>
              <p className="text-sm">
                <span className="font-semibold">{examQuestions.length} sual</span> · <span className="font-semibold">{totalPoints} bal</span>
              </p>
              {Object.keys(typeCounts).length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs text-muted-foreground">Tiplər:</span>
                  {(Object.entries(typeCounts) as [QuestionType, number][]).map(([type, cnt]) => (
                    <span key={type} className="text-xs border rounded px-1.5 py-0.5 text-muted-foreground bg-muted">
                      {QUESTION_TYPE_LABELS[type]}({cnt})
                    </span>
                  ))}
                </div>
              )}
              {examQuestions.length > 0 && (
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-muted-foreground">Çətinlik:</span>
                  {easyCnt > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                      {easyCnt} asan
                    </span>
                  )}
                  {mediumCnt > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" />
                      {mediumCnt} orta
                    </span>
                  )}
                  {hardCnt > 0 && (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                      {hardCnt} çətin
                    </span>
                  )}
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tənzimləmələr</p>
              <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                {settingRows.map(({ label, on }) => (
                  <div key={label} className="flex items-center gap-2 text-xs">
                    <span className={cn("font-medium shrink-0", on ? "text-brand-success" : "text-muted-foreground")}>{on ? "✓" : "✗"}</span>
                    <span className={on ? "text-foreground" : "text-muted-foreground"}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded-lg bg-card overflow-hidden">
          <div className="px-4 py-3 border-b bg-muted/40">
            <h2 className="text-sm font-semibold">Suallar ({examQuestions.length})</h2>
          </div>
          <div className="divide-y max-h-80 overflow-y-auto">
            {examQuestions.map((q, idx) => (
              <div key={q.id} className="flex items-start gap-2 p-3 text-sm">
                <span className="text-xs text-muted-foreground w-5 shrink-0">{idx + 1}.</span>
                <p className="flex-1 line-clamp-1 text-xs">{q.text}</p>
                <span className="text-xs text-muted-foreground shrink-0">
                  {questionPointsOverride[q.id] ?? q.points} bal · {DIFFICULTY_LABELS[q.difficulty as Difficulty]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button type="button" className="bg-brand-primary hover:bg-brand-primary-light text-white" onClick={onPublish} disabled={saving || publishing}>
            {publishing ? "Dərc edilir..." : "Dərc et"}
          </Button>
          <Button type="button" variant="outline" onClick={onSaveDraft} disabled={saving}>
            {saving ? "Saxlanılır..." : "Qaralama kimi saxla"}
          </Button>
        </div>
      </div>
    </div>
  )
}
