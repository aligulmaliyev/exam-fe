import { Checkbox } from "@/components/ui/checkbox"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"

interface AnswerProps {
  question: AttemptQuestion
  value: QuestionAnswerValue
  onChange: (value: QuestionAnswerValue) => void
  readonly?: boolean
}

const OPTION_LABELS = ["A", "B", "C", "D", "E", "F"]

export function AnswerMCQ({ question, value, onChange, readonly }: AnswerProps) {
  const options = question.options ?? []
  const selected = value.selectedOptionId

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((opt, idx) => {
        const isSelected = selected === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange({ selectedOptionId: opt.id })}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${isSelected ? "border-brand-secondary bg-brand-row-selected" : "border-muted hover:border-muted-foreground/40"} ${readonly ? "cursor-default" : "cursor-pointer"}`}
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${isSelected ? "bg-brand-secondary text-white" : "bg-muted text-muted-foreground"}`}>
              {OPTION_LABELS[idx] ?? idx + 1}
            </span>
            <span className="text-sm">{opt.text}</span>
          </button>
        )
      })}
    </div>
  )
}

export function AnswerMultiSelect({ question, value, onChange, readonly }: AnswerProps) {
  const options = question.options ?? []
  const selected = value.selectedOptionIds ?? []

  function toggle(id: string) {
    if (readonly) return
    const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]
    onChange({ selectedOptionIds: next })
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">Bütün doğru variantları seçin</p>
      {options.map((opt) => {
        const isSelected = selected.includes(opt.id)
        return (
          <div
            key={opt.id}
            onClick={() => toggle(opt.id)}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${isSelected ? "border-brand-secondary bg-brand-row-selected" : "border-muted hover:border-muted-foreground/40"} ${readonly ? "cursor-default" : "cursor-pointer"}`}
          >
            <Checkbox checked={isSelected} onCheckedChange={() => toggle(opt.id)} disabled={readonly} />
            <span className="text-sm">{opt.text}</span>
          </div>
        )
      })}
    </div>
  )
}
