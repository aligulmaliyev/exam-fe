import { cn } from "@/lib/utils"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"
import { QuestionAnswer } from "./QuestionAnswer"

interface ExamQuestionAreaProps {
  currentQuestion: AttemptQuestion
  isFlagged: boolean
  currentAnswer: QuestionAnswerValue
  onFlagToggle: () => void
  onAnswerChange: (answer: QuestionAnswerValue) => void
  questionOfLabel: string
  pointsLabel: string
}

export function ExamQuestionArea({
  currentQuestion,
  isFlagged,
  currentAnswer,
  onFlagToggle,
  onAnswerChange,
  questionOfLabel,
  pointsLabel,
}: ExamQuestionAreaProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-[var(--exam-content-bg)]">
      <div className="max-w-2xl mx-auto py-8 px-4 md:px-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold text-brand-primary bg-brand-primary/10 px-2.5 py-0.5 rounded-full">
                {questionOfLabel}
              </span>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{pointsLabel}</span>
            </div>
            <p className="text-base font-medium leading-relaxed text-foreground">
              {currentQuestion.type === "FILL_BLANK" ? null : currentQuestion.text}
            </p>
          </div>

          <button
            type="button"
            onClick={onFlagToggle}
            aria-label={isFlagged ? "İşarəni sil" : "Sualı işarələ"}
            className={cn(
              "shrink-0 p-2.5 rounded-xl border-2 transition-all",
              isFlagged
                ? "border-orange-400 bg-orange-50 dark:bg-orange-950/20 text-orange-500"
                : "border-border text-muted-foreground hover:border-orange-300 hover:text-orange-400 hover:bg-orange-50/50",
            )}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill={isFlagged ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
          </button>
        </div>

        <div className="bg-background rounded-xl border p-5 shadow-sm min-h-40">
          <QuestionAnswer question={currentQuestion} value={currentAnswer} onChange={onAnswerChange} />
        </div>
      </div>
    </main>
  )
}
