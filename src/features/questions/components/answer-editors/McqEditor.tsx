import { DndContext, closestCenter } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SortableOptionRow } from "@/features/questions/components/SortableRows"
import { generateId } from "@/features/questions/constants/questionTypeConstants"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function McqEditor({ answer, multi }: { answer: QuestionAnswerState; multi?: boolean }) {
  const { options, setOptions, correctOptionId, setCorrectOptionId, correctOptionIds, setCorrectOptionIds, sensors, handleOptionDragEnd } = answer

  function isCorrect(id: string) {
    return multi ? correctOptionIds.includes(id) : correctOptionId === id
  }

  function toggle(id: string) {
    if (multi) {
      setCorrectOptionIds(correctOptionIds.includes(id) ? correctOptionIds.filter((x) => x !== id) : [...correctOptionIds, id])
    } else {
      setCorrectOptionId(id)
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">{multi ? "Bütün doğru variantları seçin" : "Doğru variantı seçin"}</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleOptionDragEnd}>
        <SortableContext items={options.map((o) => o.id)} strategy={verticalListSortingStrategy}>
          {options.map((opt, idx) => (
            <SortableOptionRow
              key={opt.id}
              id={opt.id}
              idx={idx}
              isMulti={!!multi}
              isCorrect={isCorrect(opt.id)}
              text={opt.text}
              onToggleCorrect={() => toggle(opt.id)}
              onTextChange={(text) => setOptions(options.map((o) => (o.id === opt.id ? { ...o, text } : o)))}
              onRemove={() => setOptions(options.filter((o) => o.id !== opt.id))}
              canRemove={options.length > 2}
            />
          ))}
        </SortableContext>
      </DndContext>
      {options.length < 8 && (
        <Button type="button" variant="outline" size="sm" onClick={() => setOptions([...options, { id: generateId(), text: "" }])}>
          <Plus className="w-3.5 h-3.5 mr-1" /> Variant əlavə et
        </Button>
      )}
    </div>
  )
}
