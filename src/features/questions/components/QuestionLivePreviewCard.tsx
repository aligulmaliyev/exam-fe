import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { DIFFICULTY_COLORS, TYPE_COLORS } from "@/features/questions/constants/questionTypeConstants"
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS, type Difficulty, type QuestionType } from "@/features/questions/types/question.types"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

interface QuestionLivePreviewCardProps {
  type: QuestionType
  difficulty: Difficulty
  text: string
  points: number
  answer: QuestionAnswerState
}

export function QuestionLivePreviewCard({ type, difficulty, text, points, answer }: QuestionLivePreviewCardProps) {
  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block">Önizləmə</label>

        <div className="border rounded-md p-3 bg-muted/30 space-y-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", TYPE_COLORS[type])}>{QUESTION_TYPE_LABELS[type]}</span>
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", DIFFICULTY_COLORS[difficulty])}>{DIFFICULTY_LABELS[difficulty]}</span>
            <span className="text-[10px] text-muted-foreground ml-auto font-medium">{points || 1} bal</span>
          </div>

          {text ? (
            <p className="text-xs line-clamp-3 text-foreground">{text}</p>
          ) : (
            <p className="text-xs text-muted-foreground italic">Sual mətni buradan görünəcək...</p>
          )}

          <div className="pt-1.5 border-t space-y-1">
            {type === "MCQ" &&
              answer.options.slice(0, 4).map((o) =>
                o.text ? (
                  <div key={o.id} className={cn("flex items-center gap-1.5 text-[11px] rounded px-1.5 py-0.5", answer.correctOptionId === o.id ? "text-green-700 font-medium" : "text-muted-foreground")}>
                    <span>{answer.correctOptionId === o.id ? "●" : "○"}</span>
                    <span className="truncate">{o.text}</span>
                  </div>
                ) : null,
              )}

            {type === "MULTI_SELECT" &&
              answer.options.slice(0, 4).map((o) =>
                o.text ? (
                  <div key={o.id} className={cn("flex items-center gap-1.5 text-[11px] rounded px-1.5 py-0.5", answer.correctOptionIds.includes(o.id) ? "text-green-700 font-medium" : "text-muted-foreground")}>
                    <span>{answer.correctOptionIds.includes(o.id) ? "☑" : "☐"}</span>
                    <span className="truncate">{o.text}</span>
                  </div>
                ) : null,
              )}

            {type === "TRUE_FALSE" && (
              <div className="flex gap-2">
                <span className={cn("text-[11px] px-2 py-0.5 rounded font-medium", answer.correctBoolean === true ? "bg-green-100 text-green-700" : "text-muted-foreground")}>Doğru</span>
                <span className={cn("text-[11px] px-2 py-0.5 rounded font-medium", answer.correctBoolean === false ? "bg-red-100 text-red-700" : "text-muted-foreground")}>Yanlış</span>
              </div>
            )}

            {type === "FILL_BLANK" && (
              <p className="text-[11px] text-muted-foreground">
                {answer.blanks.length} boşluqdan {answer.blanks.filter((b) => !!b.answers).length}-i doldurulub
              </p>
            )}

            {type === "SHORT_ANSWER" && (
              <p className="text-[11px] text-muted-foreground">
                {answer.keywords.length > 0 ? answer.keywords.slice(0, 3).join(", ") + (answer.keywords.length > 3 ? "..." : "") : "Açar söz yoxdur"}
              </p>
            )}

            {type === "ESSAY" && (
              <p className="text-[11px] text-muted-foreground">
                {answer.rubric.length} meyar, maks. {answer.maxWords} söz
              </p>
            )}

            {type === "MATCHING" && (
              <p className="text-[11px] text-muted-foreground">
                {answer.pairs.filter((p) => !!p.left).length}/{answer.pairs.length} cüt doldurulub
              </p>
            )}

            {type === "ORDERING" && (
              <div className="space-y-0.5">
                {answer.orderItems.slice(0, 3).map((o, idx) =>
                  o.text ? (
                    <div key={o.id} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span className="text-brand-secondary font-bold">{idx + 1}.</span>
                      <span className="truncate">{o.text}</span>
                    </div>
                  ) : null,
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
