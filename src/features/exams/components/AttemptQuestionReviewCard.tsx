import { useState } from "react"
import { Check, Pencil } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useGradeAnswer } from "@/features/exams/hooks/useExamAttempts"
import { summarizeAnswer, summarizeCorrectAnswer } from "@/features/exams/utils/answerSummary"
import { QUESTION_TYPE_LABELS, type QuestionType } from "@/features/questions/types/question.types"
import type { AttemptQuestionReview } from "@/features/exams/types/attemptAdmin.types"

interface AttemptQuestionReviewCardProps {
  examId: string
  attemptId: string
  index: number
  question: AttemptQuestionReview
}

export function AttemptQuestionReviewCard({ examId, attemptId, index, question: q }: AttemptQuestionReviewCardProps) {
  const gradeMutation = useGradeAnswer(examId)
  const [editing, setEditing] = useState(false)
  const [points, setPoints] = useState(q.earnedPoints ?? 0)

  const isManual = !q.autoGraded

  function handleSave() {
    const clamped = Math.max(0, Math.min(points, q.points))
    gradeMutation.mutate(
      { attemptId, examQuestionId: q.examQuestionId, earnedPoints: clamped },
      { onSuccess: () => setEditing(false) },
    )
  }

  return (
    <div className="rounded-lg border p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="min-w-0 flex-1 text-sm font-medium">
          {index + 1}. {q.text}
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <Badge variant="secondary">{QUESTION_TYPE_LABELS[q.type as QuestionType]}</Badge>
          {!isManual && (
            <Badge variant={q.earnedPoints && q.earnedPoints > 0 ? "default" : "destructive"}>
              {q.earnedPoints ?? 0} / {q.points}
            </Badge>
          )}
          {isManual && !editing && (
            <Badge variant={q.manuallyGraded ? "default" : "destructive"}>
              {q.manuallyGraded ? `${q.earnedPoints ?? 0} / ${q.points}` : "Qiymətləndirilməyib"}
            </Badge>
          )}
        </div>
      </div>

      <p className="text-sm">
        <span className="text-muted-foreground">Cavab: </span>
        {summarizeAnswer(q)}
      </p>
      {!isManual && (
        <p className="mt-1 text-sm">
          <span className="text-muted-foreground">Doğru cavab: </span>
          {summarizeCorrectAnswer(q)}
        </p>
      )}

      {isManual && (
        <div className="mt-2 flex items-center gap-2 border-t pt-2">
          {editing ? (
            <>
              <Input
                type="number"
                min={0}
                max={q.points}
                value={points}
                onChange={(e) => setPoints(Number(e.target.value))}
                className="h-8 w-20 text-sm"
              />
              <span className="text-xs text-muted-foreground">/ {q.points} bal</span>
              <Button size="sm" className="h-8" onClick={handleSave} disabled={gradeMutation.isPending}>
                <Check className="size-3.5" /> Yadda saxla
              </Button>
              <Button size="sm" variant="ghost" className="h-8" onClick={() => setEditing(false)}>
                Ləğv et
              </Button>
            </>
          ) : (
            <Button size="sm" variant="outline" className="h-8" onClick={() => { setPoints(q.earnedPoints ?? 0); setEditing(true) }}>
              <Pencil className="size-3.5" /> {q.manuallyGraded ? "Balı düzəlt" : "Qiymətləndir"}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
