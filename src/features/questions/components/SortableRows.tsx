import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface SortableOptionRowProps {
  id: string
  idx: number
  isMulti: boolean
  isCorrect: boolean
  text: string
  onToggleCorrect: () => void
  onTextChange: (text: string) => void
  onRemove: () => void
  canRemove: boolean
}

export function SortableOptionRow({ id, idx, isMulti, isCorrect, text, onToggleCorrect, onTextChange, onRemove, canRemove }: SortableOptionRowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }
  const letterLabel = String.fromCharCode(65 + idx)

  return (
    <div ref={setNodeRef} style={style} className={cn("flex items-center gap-2 rounded-lg border p-2.5", isCorrect ? "border-green-400 bg-green-50" : "bg-background")}>
      <button type="button" {...listeners} {...attributes} className="cursor-grab text-muted-foreground hover:text-foreground">
        <GripVertical className="w-4 h-4" />
      </button>
      <span className="text-xs font-bold text-muted-foreground w-5 shrink-0">{letterLabel}</span>
      <input
        type={isMulti ? "checkbox" : "radio"}
        checked={isCorrect}
        onChange={onToggleCorrect}
        className="shrink-0 accent-green-600"
      />
      <input
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder={`Variant ${letterLabel}`}
        className="flex-1 bg-transparent text-sm outline-none"
      />
      {canRemove && (
        <button type="button" onClick={onRemove} className="text-muted-foreground hover:text-destructive shrink-0">
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  )
}

interface SortableOrderRowProps {
  id: string
  idx: number
  text: string
  onTextChange: (text: string) => void
  onRemove: () => void
  canRemove: boolean
}

export function SortableOrderRow({ id, idx, text, onTextChange, onRemove, canRemove }: SortableOrderRowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-2 border rounded-lg p-2.5 bg-background">
      <button type="button" {...listeners} {...attributes} className="cursor-grab text-muted-foreground">
        <GripVertical className="w-4 h-4" />
      </button>
      <span className="text-xs font-bold text-brand-secondary w-5 shrink-0">{idx + 1}.</span>
      <input
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder={`Element ${idx + 1}`}
        className="flex-1 bg-transparent text-sm outline-none"
      />
      {canRemove && (
        <button type="button" onClick={onRemove} className="text-muted-foreground hover:text-destructive">
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  )
}
