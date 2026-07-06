import { LabeledSelect } from "@/components/shared/LabeledSelect"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"

interface AnswerProps {
  question: AttemptQuestion
  value: QuestionAnswerValue
  onChange: (value: QuestionAnswerValue) => void
  readonly?: boolean
}

export function AnswerMatching({ question, value, onChange, readonly }: AnswerProps) {
  const leftItems = question.matchingLeftItems ?? []
  const rightItems = question.matchingRightItems ?? []
  const studentPairs = value.pairs ?? []

  function setRight(left: string, right: string) {
    const next = studentPairs.filter((p) => p.left !== left)
    if (right) next.push({ left, right })
    onChange({ pairs: next })
  }

  if (leftItems.length === 0) {
    return <div className="p-4 border rounded-lg text-sm text-muted-foreground text-center">Uyğunlaşdırma məlumatı yoxdur</div>
  }

  return (
    <div className="space-y-3">
      {leftItems.map((left) => {
        const selected = studentPairs.find((p) => p.left === left)?.right || undefined
        return (
          <div key={left} className="flex items-center gap-3">
            <div className="flex-1 p-3 bg-muted rounded-lg text-sm font-medium">{left}</div>
            <span className="text-muted-foreground">→</span>
            <div className="flex-1">
              <LabeledSelect
                value={selected ?? ""}
                onChange={(v) => {
                  if (!readonly && v) setRight(left, v)
                }}
                options={rightItems.map((r) => ({ value: r, label: r }))}
                placeholder="Seçin"
                disabled={readonly}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
