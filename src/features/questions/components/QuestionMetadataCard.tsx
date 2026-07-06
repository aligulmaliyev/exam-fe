import type { UseFormRegister } from "react-hook-form"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { getDifficultyOptions } from "@/features/questions/constants/questionTypeConstants"
import type { Difficulty, QuestionFormFieldValues } from "@/features/questions/types/question.types"

interface QuestionMetadataCardProps {
  difficulty: Difficulty
  onDifficultyChange: (d: Difficulty) => void
  register: UseFormRegister<QuestionFormFieldValues>
}

export function QuestionMetadataCard({ difficulty, onDifficultyChange, register }: QuestionMetadataCardProps) {
  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <div>
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Çətinlik</label>
          <div className="grid grid-cols-3 gap-1.5">
            {getDifficultyOptions().map(({ d, label, activeClass }) => (
              <button
                key={d}
                type="button"
                onClick={() => onDifficultyChange(d)}
                className={cn("h-9 rounded-md border-2 text-xs font-semibold transition-all", difficulty === d ? activeClass : "border-muted hover:border-muted-foreground")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Bal</label>
          <Input type="number" min={1} max={100} className="h-9 text-sm" {...register("points", { valueAsNumber: true })} />
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider block mb-1">Mövzu (opsional)</label>
          <Input placeholder="Məs. Kimyəvi elementlər" className="h-9 text-sm" {...register("subject")} />
        </div>
      </CardContent>
    </Card>
  )
}
