import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function FillBlankEditor({ answer }: { answer: QuestionAnswerState }) {
  const { blanks, setBlanks } = answer

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground bg-muted/50 rounded-md p-3">
        <strong className="text-foreground">İpucu:</strong> Sual mətnində hər boşluğun yerinə <code>[___]</code> yazın.
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{blanks.length} boşluq</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-7 text-xs"
          onClick={() => setBlanks([...blanks, { index: blanks.length, answers: "", caseSensitive: false }])}
        >
          <Plus className="w-3 h-3 mr-1" /> Boşluq əlavə et
        </Button>
      </div>
      {blanks.map((blank, idx) => (
        <div key={idx} className="border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-secondary">Boşluq {idx + 1}</span>
            {blanks.length > 1 && (
              <button type="button" onClick={() => setBlanks(blanks.filter((_, i) => i !== idx))} className="text-muted-foreground hover:text-destructive">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div>
            <Label className="text-xs">Doğru cavablar (vergüllə ayrılmış alternativlər)</Label>
            <Input
              placeholder="cavab1, cavab2"
              value={blank.answers}
              onChange={(e) => setBlanks(blanks.map((b, i) => (i === idx ? { ...b, answers: e.target.value } : b)))}
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={blank.caseSensitive}
              onCheckedChange={(checked) => setBlanks(blanks.map((b, i) => (i === idx ? { ...b, caseSensitive: !!checked } : b)))}
              id={`cs-${idx}`}
            />
            <label htmlFor={`cs-${idx}`} className="text-xs text-muted-foreground cursor-pointer">
              Böyük/kiçik hərfə həssas
            </label>
          </div>
        </div>
      ))}
    </div>
  )
}
