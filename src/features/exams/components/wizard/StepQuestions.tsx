import { useState } from "react"
import type { DragEndEvent, SensorDescriptor, SensorOptions } from "@dnd-kit/core"
import { useNavigate } from "react-router-dom"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/shared/SearchInput"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { cn } from "@/lib/utils"
import { useQuestions } from "@/features/questions/hooks/useQuestions"
import { QuestionPoolRow } from "./QuestionPoolRow"
import { ExamQuestionPanel } from "./ExamQuestionPanel"
import type { Question } from "@/features/questions/types/question.types"

interface StepQuestionsProps {
  examQuestions: Question[]
  examQuestionOrder: string[]
  totalPoints: number
  questionPointsOverride: Record<string, number>
  watchedQuestionIds: string[]
  sensors: SensorDescriptor<SensorOptions>[]
  onTogglePoolQuestion: (q: Question) => void
  onRemoveFromExam: (id: string) => void
  onPointsChange: (id: string, pts: number) => void
  onDragEnd: (event: DragEndEvent) => void
  questionIdsError?: string
}

export function StepQuestions({
  examQuestions,
  examQuestionOrder,
  totalPoints,
  questionPointsOverride,
  watchedQuestionIds,
  sensors,
  onTogglePoolQuestion,
  onRemoveFromExam,
  onPointsChange,
  onDragEnd,
  questionIdsError,
}: StepQuestionsProps) {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const [mobilePanel, setMobilePanel] = useState<"pool" | "selected">("pool")
  const { data, isLoading } = useQuestions({ page: 1, limit: 200, search: search || undefined })

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex shrink-0 border-b bg-background md:hidden">
        <button
          type="button"
          onClick={() => setMobilePanel("pool")}
          className={cn("flex-1 py-2 text-sm font-medium transition-colors", mobilePanel === "pool" ? "border-b-2 border-brand-primary text-brand-primary" : "text-muted-foreground")}
        >
          Suallar
        </button>
        <button
          type="button"
          onClick={() => setMobilePanel("selected")}
          className={cn("flex-1 py-2 text-sm font-medium transition-colors", mobilePanel === "selected" ? "border-b-2 border-brand-primary text-brand-primary" : "text-muted-foreground")}
        >
          Seçilmiş ({examQuestions.length})
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className={cn("flex-col border-r overflow-hidden flex-1 min-w-0", mobilePanel === "pool" ? "flex" : "hidden md:flex")}>
          <div className="shrink-0 flex items-center gap-2 border-b px-3 py-2.5">
            <SearchInput value={search} onChange={setSearch} placeholder="Sual axtar..." className="flex-1" />
            <Button type="button" variant="outline" size="sm" onClick={() => navigate("/admin/questions/create")}>
              <Plus className="size-4" /> Yeni sual
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
            {isLoading && <LoadingScreen />}
            {!isLoading &&
              data?.items.map((q) => <QuestionPoolRow key={q.id} q={q} selected={watchedQuestionIds.includes(q.id)} onToggle={() => onTogglePoolQuestion(q)} />)}
            {!isLoading && data?.items.length === 0 && <p className="text-center text-xs text-muted-foreground py-8">Sual tapılmadı</p>}
          </div>
          {questionIdsError && <p className="shrink-0 border-t px-3 py-2 text-xs text-destructive">{questionIdsError}</p>}
        </div>

        <ExamQuestionPanel
          examQuestions={examQuestions}
          examQuestionOrder={examQuestionOrder}
          totalPoints={totalPoints}
          questionPointsOverride={questionPointsOverride}
          sensors={sensors}
          onRemoveFromExam={onRemoveFromExam}
          onPointsChange={onPointsChange}
          onDragEnd={onDragEnd}
          mobileVisible={mobilePanel === "selected"}
        />
      </div>
    </div>
  )
}
