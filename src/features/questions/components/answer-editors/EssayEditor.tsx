import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function EssayEditor({ answer }: { answer: QuestionAnswerState }) {
  const { minWords, setMinWords, maxWords, setMaxWords, rubric, setRubric } = answer
  const rubricTotal = rubric.reduce((sum, r) => sum + (r.maxPoints || 0), 0)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs">Minimum söz sayı</Label>
          <Input type="number" min={0} value={minWords} onChange={(e) => setMinWords(Number(e.target.value))} />
        </div>
        <div>
          <Label className="text-xs">Maksimum söz sayı</Label>
          <Input type="number" min={50} value={maxWords} onChange={(e) => setMaxWords(Number(e.target.value))} />
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Qiymətləndirmə meyarları (rubrik)</label>
          <span className="text-xs text-muted-foreground">Cəm: {rubricTotal} bal</span>
        </div>
        <div className="border rounded-lg overflow-hidden">
          <div className="grid grid-cols-[1fr_80px_32px] bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground border-b">
            <span>Meyar</span>
            <span>Maks. bal</span>
            <span />
          </div>
          {rubric.map((row, idx) => (
            <div key={idx} className="grid grid-cols-[1fr_80px_32px] gap-2 items-center px-3 py-2 border-b last:border-b-0">
              <Input
                placeholder="Meyar adı"
                className="h-7 text-xs border-0 bg-transparent p-0 focus-visible:ring-0"
                value={row.criterion}
                onChange={(e) => setRubric(rubric.map((r, i) => (i === idx ? { ...r, criterion: e.target.value } : r)))}
              />
              <Input
                type="number"
                min={1}
                className="h-7 text-xs"
                value={row.maxPoints}
                onChange={(e) => setRubric(rubric.map((r, i) => (i === idx ? { ...r, maxPoints: Number(e.target.value) } : r)))}
              />
              <button type="button" onClick={() => setRubric(rubric.filter((_, i) => i !== idx))} className="text-muted-foreground hover:text-destructive">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <Button type="button" variant="outline" size="sm" className="w-full h-8 text-xs border-dashed" onClick={() => setRubric([...rubric, { criterion: "", maxPoints: 5 }])}>
          <Plus className="w-3 h-3 mr-1" /> Meyar əlavə et
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">Esse sualları əl ilə qiymətləndirilir.</p>
    </div>
  )
}
