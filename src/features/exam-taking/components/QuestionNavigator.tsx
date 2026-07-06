import { cn } from "@/lib/utils"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"

interface QuestionNavigatorProps {
  questions: AttemptQuestion[]
  currentIndex: number
  onNavigate: (i: number) => void
  answers: Record<string, QuestionAnswerValue>
  flags: Set<string>
}

export function QuestionNavigator({ questions, currentIndex, onNavigate, answers, flags }: QuestionNavigatorProps) {
  const answeredCount = questions.filter((q) => {
    const a = answers[q.examQuestionId]
    return a && Object.keys(a).length > 0
  }).length

  return (
    <aside className="hidden lg:flex w-60 shrink-0 border-l bg-background flex-col gap-4 p-4 overflow-y-auto">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suallar</p>

      <div className="grid grid-cols-5 gap-1.5">
        {questions.map((q, i) => {
          const isCurrent = i === currentIndex
          const isAnswered = answers[q.examQuestionId] !== undefined && Object.keys(answers[q.examQuestionId]).length > 0
          const isFlagged = flags.has(q.examQuestionId)

          return (
            <button
              key={q.examQuestionId}
              type="button"
              onClick={() => onNavigate(i)}
              className={cn(
                "w-9 h-9 rounded-lg text-xs font-semibold transition-all relative border",
                isCurrent && "ring-2 ring-brand-primary ring-offset-1 bg-brand-primary text-white border-brand-primary",
                isAnswered && !isCurrent && "bg-brand-primary text-white border-brand-primary",
                !isAnswered && !isCurrent && "border-border text-muted-foreground hover:border-brand-primary/40 hover:text-foreground",
              )}
            >
              {i + 1}
              {isFlagged && <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full border border-background" />}
            </button>
          )
        })}
      </div>

      <div className="mt-auto space-y-1.5 text-xs border-t pt-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="w-3 h-3 rounded-sm bg-brand-primary shrink-0 inline-block" />
          Cavablanıb: {answeredCount}/{questions.length}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="w-3 h-3 rounded-sm bg-orange-400 shrink-0 inline-block" />
          İşarələnib: {flags.size}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="w-3 h-3 rounded-sm border border-border shrink-0 inline-block" />
          Cavabsız: {questions.length - answeredCount}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate(-1)}
        className="w-full py-2 rounded-lg bg-brand-success hover:bg-brand-success/90 text-white text-sm font-medium transition-colors"
      >
        Təhvil ver
      </button>
    </aside>
  )
}
