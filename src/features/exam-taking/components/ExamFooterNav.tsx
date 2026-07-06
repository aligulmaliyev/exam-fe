import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import type { QState } from "@/features/exam-taking/hooks/useAttemptTakeState"

interface ExamFooterNavProps {
  currentIdx: number
  questionCount: number
  isLast: boolean
  getQState: (idx: number) => QState
  onGoTo: (idx: number) => void
  onOpenSubmit: () => void
}

export function ExamFooterNav({ currentIdx, questionCount, isLast, getQState, onGoTo, onOpenSubmit }: ExamFooterNavProps) {
  return (
    <footer className="h-14 bg-background border-t px-4 md:px-6 flex items-center justify-between shrink-0">
      <Button variant="outline" size="sm" disabled={currentIdx === 0} onClick={() => onGoTo(currentIdx - 1)} className="gap-1">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Əvvəlki
      </Button>

      <div className="flex gap-1 lg:hidden overflow-x-auto max-w-48 py-1">
        {Array.from({ length: questionCount }).map((_, idx) => {
          const s = getQState(idx)
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onGoTo(idx)}
              className={cn(
                "w-6 h-6 rounded text-xs font-medium shrink-0 transition-colors",
                s === "current" && "bg-brand-primary text-white",
                s === "answered" && "bg-brand-primary/70 text-white",
                s === "flagged" && "bg-orange-400 text-white",
                s === "not-visited" && "bg-muted text-muted-foreground",
              )}
            >
              {idx + 1}
            </button>
          )
        })}
      </div>

      {isLast ? (
        <Button size="sm" className="bg-brand-success hover:bg-brand-success/90 text-white gap-1" onClick={onOpenSubmit}>
          Bax və təhvil ver <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      ) : (
        <Button size="sm" className="bg-brand-primary hover:bg-brand-primary-light text-white gap-1" onClick={() => onGoTo(currentIdx + 1)}>
          Növbəti <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      )}
    </footer>
  )
}
