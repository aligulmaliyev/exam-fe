import { CSS } from "@dnd-kit/utilities"
import { useSortable } from "@dnd-kit/sortable"
import { GripVertical, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { DIFFICULTY_COLORS } from "@/features/questions/constants/questionTypeConstants"
import { DIFFICULTY_LABELS, QUESTION_TYPE_LABELS, type Question } from "@/features/questions/types/question.types"

interface SortableExamQuestionProps {
  q: Question
  index: number
  points: number
  onPointsChange: (pts: number) => void
  onRemove: () => void
}

export function SortableExamQuestion({ q, index, points, onPointsChange, onRemove }: SortableExamQuestionProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: q.id })

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn("flex items-start gap-2 p-2.5 border rounded-lg bg-card text-sm group", isDragging && "opacity-50 shadow-lg z-10")}
    >
      <button {...attributes} {...listeners} className="mt-0.5 text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing shrink-0" tabIndex={-1}>
        <GripVertical className="w-3.5 h-3.5" />
      </button>
      <span className="text-xs text-muted-foreground w-4 mt-0.5 shrink-0">{index + 1}.</span>
      <div className="flex-1 min-w-0">
        <p className="line-clamp-2 text-xs leading-snug">{q.text}</p>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-[10px] border rounded px-1 text-muted-foreground">{QUESTION_TYPE_LABELS[q.type]}</span>
          <span className={cn("text-[10px] rounded px-1", DIFFICULTY_COLORS[q.difficulty])}>{DIFFICULTY_LABELS[q.difficulty]}</span>
        </div>
      </div>
      <input
        type="number"
        min={1}
        max={100}
        value={points}
        onChange={(e) => onPointsChange(Number(e.target.value))}
        className="w-12 h-6 text-xs border rounded px-1 text-center bg-background shrink-0"
      />
      <button onClick={onRemove} className="mt-0.5 text-muted-foreground hover:text-red-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
