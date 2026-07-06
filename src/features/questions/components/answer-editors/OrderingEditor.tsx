import { DndContext, closestCenter } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SortableOrderRow } from "@/features/questions/components/SortableRows"
import { generateId } from "@/features/questions/constants/questionTypeConstants"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function OrderingEditor({ answer }: { answer: QuestionAnswerState }) {
  const { orderItems, setOrderItems, sensors, handleOrderDragEnd } = answer

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">Elementləri düzgün sıraya (yuxarıdan aşağı) çəkib ötürün</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleOrderDragEnd}>
        <SortableContext items={orderItems.map((o) => o.id)} strategy={verticalListSortingStrategy}>
          {orderItems.map((item, idx) => (
            <SortableOrderRow
              key={item.id}
              id={item.id}
              idx={idx}
              text={item.text}
              onTextChange={(text) => setOrderItems(orderItems.map((o) => (o.id === item.id ? { ...o, text } : o)))}
              onRemove={() => setOrderItems(orderItems.filter((o) => o.id !== item.id))}
              canRemove={orderItems.length > 3}
            />
          ))}
        </SortableContext>
      </DndContext>
      {orderItems.length < 10 && (
        <Button type="button" variant="outline" size="sm" className="w-full h-8 text-xs border-dashed" onClick={() => setOrderItems([...orderItems, { id: generateId(), text: "" }])}>
          <Plus className="w-3 h-3 mr-1" /> Element əlavə et
        </Button>
      )}
    </div>
  )
}
