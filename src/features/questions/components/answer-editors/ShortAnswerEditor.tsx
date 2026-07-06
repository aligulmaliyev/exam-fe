import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TagChipInput } from "@/features/questions/components/TagChipInput"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function ShortAnswerEditor({ answer }: { answer: QuestionAnswerState }) {
  const { keywords, setKeywords, minWords, setMinWords } = answer

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium mb-2 block">Açar sözlər</label>
        <p className="text-xs text-muted-foreground mb-2">Əl ilə qiymətləndirərkən istinad üçün — cavabda gözlənilən açar sözlər.</p>
        <TagChipInput values={keywords} onChange={setKeywords} placeholder="Açar söz yazıb Enter basın" />
      </div>
      <div>
        <Label className="text-xs">Minimum söz sayı</Label>
        <Input type="number" min={1} value={minWords} onChange={(e) => setMinWords(Number(e.target.value))} />
      </div>
      <p className="text-xs text-muted-foreground">Qısa cavab sualları əl ilə qiymətləndirilir.</p>
    </div>
  )
}
