import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical } from "lucide-react"
import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"

interface AnswerProps {
  question: AttemptQuestion
  value: QuestionAnswerValue
  onChange: (value: QuestionAnswerValue) => void
  readonly?: boolean
}

function SortableItem({ id, text, disabled }: { id: string; text: string; disabled?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-3 p-3 bg-card border rounded-lg text-sm transition-shadow ${isDragging ? "shadow-lg border-brand-secondary-light z-50" : "shadow-sm"} ${disabled ? "opacity-60" : "cursor-grab"}`}
      {...attributes}
      {...listeners}
    >
      <GripVertical className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      <span>{text}</span>
    </div>
  )
}

export function AnswerOrdering({ question, value, onChange, readonly }: AnswerProps) {
  const options = question.options ?? []
  const order = value.order ?? options.map((o) => o.id)

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIdx = order.indexOf(active.id as string)
    const newIdx = order.indexOf(over.id as string)
    onChange({ order: arrayMove(order, oldIdx, newIdx) })
  }

  const orderedOptions = order.map((id) => options.find((o) => o.id === id)).filter((o): o is NonNullable<typeof o> => !!o)

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">Elementləri düzgün sıraya çəkib ötürün</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {orderedOptions.map((opt) => (
              <SortableItem key={opt.id} id={opt.id} text={opt.text} disabled={readonly} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}
