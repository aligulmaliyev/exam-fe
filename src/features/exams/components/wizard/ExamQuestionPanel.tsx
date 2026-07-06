import { DndContext, closestCenter, type DragEndEvent, type SensorDescriptor, type SensorOptions } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { List } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Question } from "@/features/questions/types/question.types"
import { SortableExamQuestion } from "./SortableExamQuestion"

interface ExamQuestionPanelProps {
  examQuestions: Question[]
  examQuestionOrder: string[]
  totalPoints: number
  questionPointsOverride: Record<string, number>
  sensors: SensorDescriptor<SensorOptions>[]
  onRemoveFromExam: (id: string) => void
  onPointsChange: (id: string, pts: number) => void
  onDragEnd: (event: DragEndEvent) => void
  mobileVisible?: boolean
}

export function ExamQuestionPanel({ examQuestions, examQuestionOrder, totalPoints, questionPointsOverride, sensors, onRemoveFromExam, onPointsChange, onDragEnd, mobileVisible }: ExamQuestionPanelProps) {
  return (
    <div className={cn("w-full md:w-[360px] shrink-0 flex-col overflow-hidden", mobileVisible ? "flex" : "hidden md:flex")}>
      <div className="shrink-0 px-3 py-2.5 border-b bg-background flex items-center justify-between">
        <span className="text-xs font-semibold text-foreground">Seçilmiş suallar</span>
        <span className="text-xs text-muted-foreground">
          {examQuestions.length} sual · {totalPoints} bal
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5">
        {examQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <List className="w-8 h-8 text-muted-foreground/40 mb-2" />
            <p className="text-xs text-muted-foreground">Soldan sual seçin</p>
            <p className="text-[10px] text-muted-foreground/60 mt-1">Sıranı dəyişmək üçün çəkib ötürün</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={examQuestionOrder} strategy={verticalListSortingStrategy}>
              <div className="space-y-1.5">
                {examQuestions.map((q, idx) => (
                  <SortableExamQuestion
                    key={q.id}
                    q={q}
                    index={idx}
                    points={questionPointsOverride[q.id] ?? q.points}
                    onPointsChange={(pts) => onPointsChange(q.id, pts)}
                    onRemove={() => onRemoveFromExam(q.id)}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>

      <div className="shrink-0 border-t px-3 py-2 bg-muted/30">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Ümumi bal</span>
          <span className="font-semibold text-foreground">{totalPoints}</span>
        </div>
      </div>
    </div>
  )
}
