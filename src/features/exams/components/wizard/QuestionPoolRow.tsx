import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { DIFFICULTY_COLORS } from "@/features/questions/constants/questionTypeConstants"
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS, type Question } from "@/features/questions/types/question.types"

interface QuestionPoolRowProps {
  q: Question
  selected: boolean
  onToggle: () => void
}

export function QuestionPoolRow({ q, selected, onToggle }: QuestionPoolRowProps) {
  return (
    <div
      onClick={onToggle}
      className={cn(
        "flex items-start gap-2.5 p-2.5 border rounded-lg cursor-pointer transition-colors text-sm",
        selected ? "border-brand-secondary-light bg-brand-row-selected" : "hover:bg-muted",
      )}
    >
      <Checkbox checked={selected} onCheckedChange={onToggle} className="mt-0.5 shrink-0" onClick={(e) => e.stopPropagation()} />
      <div className="flex-1 min-w-0">
        <p className="text-xs line-clamp-2 leading-snug">{q.text}</p>
        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
          <span className="text-[10px] border rounded px-1 text-muted-foreground">{QUESTION_TYPE_LABELS[q.type]}</span>
          <span className={cn("text-[10px] rounded px-1", DIFFICULTY_COLORS[q.difficulty])}>{DIFFICULTY_LABELS[q.difficulty]}</span>
          <span className="text-[10px] text-muted-foreground">{q.points} bal</span>
        </div>
      </div>
    </div>
  )
}
