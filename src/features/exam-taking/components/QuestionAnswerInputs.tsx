import { Textarea } from "@/components/ui/textarea"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"

interface AnswerProps {
  question: AttemptQuestion
  value: QuestionAnswerValue
  onChange: (value: QuestionAnswerValue) => void
  readonly?: boolean
}

export function AnswerTrueFalse({ value, onChange, readonly }: AnswerProps) {
  const answer = value.value
  return (
    <div className="flex gap-4">
      {[
        { label: "Doğru", boolValue: true, color: "border-status-correct bg-green-50 text-status-correct" },
        { label: "Yanlış", boolValue: false, color: "border-status-error bg-red-50 text-status-error" },
      ].map(({ label, boolValue, color }) => {
        const isSelected = answer === boolValue
        return (
          <button
            key={label}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange({ value: boolValue })}
            className={`flex-1 py-6 rounded-xl border-2 text-lg font-semibold transition-all ${isSelected ? color : "border-muted hover:border-muted-foreground/40"} ${readonly ? "cursor-default" : "cursor-pointer"}`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

export function AnswerFillBlank({ question, value, onChange, readonly }: AnswerProps) {
  const blanks = value.blanks ?? []
  function setBlank(index: number, newValue: string) {
    const next = [...blanks]
    const existing = next.findIndex((b) => b.index === index)
    if (existing !== -1) next[existing] = { index, value: newValue }
    else next.push({ index, value: newValue })
    onChange({ blanks: next })
  }
  const plainText = question.text.replace(/<[^>]+>/g, "")
  const parts = plainText.split("[___]")
  let blankIndex = 0
  return (
    <div className="text-base leading-loose">
      {parts.map((part, i) => (
        <span key={i}>
          <span>{part}</span>
          {i < parts.length - 1 &&
            (() => {
              const currentBlankIndex = blankIndex++
              const currentValue = blanks.find((b) => b.index === currentBlankIndex)?.value ?? ""
              return (
                <input
                  type="text"
                  disabled={readonly}
                  value={currentValue}
                  onChange={(e) => setBlank(currentBlankIndex, e.target.value)}
                  className="inline-block mx-1 border-b-2 border-brand-secondary bg-transparent outline-none text-center min-w-16 px-1 focus:border-brand-secondary-light disabled:opacity-60"
                  style={{ width: Math.max(80, currentValue.length * 10 + 30) }}
                  placeholder="..."
                />
              )
            })()}
        </span>
      ))}
    </div>
  )
}

export function AnswerShortAnswer({ value, onChange, readonly }: AnswerProps) {
  return (
    <Textarea
      value={value.text ?? ""}
      onChange={(e) => onChange({ text: e.target.value })}
      disabled={readonly}
      placeholder="Cavabınızı yazın..."
      className="resize-none min-h-[96px]"
    />
  )
}

export function AnswerEssay({ value, onChange, readonly }: AnswerProps) {
  const text = value.text ?? ""
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  return (
    <div className="space-y-2">
      <Textarea
        value={text}
        onChange={(e) => onChange({ text: e.target.value })}
        disabled={readonly}
        placeholder="Esse cavabınızı yazın..."
        className="resize-none min-h-[240px]"
      />
      <div className="flex justify-end">
        <span className="text-xs text-muted-foreground">{wordCount} söz</span>
      </div>
    </div>
  )
}
