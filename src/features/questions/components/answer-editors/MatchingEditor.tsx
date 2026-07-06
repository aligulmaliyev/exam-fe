import { ArrowRight, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TagChipInput } from "@/features/questions/components/TagChipInput"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function MatchingEditor({ answer }: { answer: QuestionAnswerState }) {
  const { pairs, setPairs, distractors, setDistractors } = answer

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[1fr_auto_1fr_32px] gap-2 text-xs font-medium text-muted-foreground px-1">
        <span>Sol tərəf</span>
        <span />
        <span>Sağ tərəf</span>
        <span />
      </div>
      {pairs.map((pair, idx) => (
        <div key={idx} className="grid grid-cols-[1fr_auto_1fr_32px] gap-2 items-center">
          <Input
            placeholder="Sol tərəf"
            value={pair.left}
            onChange={(e) => setPairs(pairs.map((p, i) => (i === idx ? { ...p, left: e.target.value } : p)))}
          />
          <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
          <Input
            placeholder="Sağ tərəf"
            value={pair.right}
            onChange={(e) => setPairs(pairs.map((p, i) => (i === idx ? { ...p, right: e.target.value } : p)))}
          />
          {pairs.length > 3 && (
            <button type="button" onClick={() => setPairs(pairs.filter((_, i) => i !== idx))} className="text-muted-foreground hover:text-destructive">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ))}
      {pairs.length < 10 && (
        <Button type="button" variant="outline" size="sm" className="w-full h-8 text-xs border-dashed" onClick={() => setPairs([...pairs, { left: "", right: "" }])}>
          <Plus className="w-3 h-3 mr-1" /> Cüt əlavə et
        </Button>
      )}
      <div className="pt-2 border-t space-y-2">
        <label className="text-xs font-medium text-muted-foreground">Yanıltıcı variantlar (sağ sütuna əlavə olunur, heç bir cütlə uyğun gəlmir)</label>
        <TagChipInput values={distractors} onChange={setDistractors} placeholder="Yanıltıcı variant yazıb Enter basın" chipClassName="bg-orange-50 text-orange-700 border border-orange-200" dashed />
      </div>
    </div>
  )
}
