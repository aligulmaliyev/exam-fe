import type { UseFormRegister } from "react-hook-form"
import { cn } from "@/lib/utils"
import { QuestionFormSection } from "@/features/questions/components/QuestionFormSection"
import { AnswerForm } from "@/features/questions/components/AnswerForm"
import { Textarea } from "@/components/ui/textarea"
import { getTypeConfig, TYPE_COLORS } from "@/features/questions/constants/questionTypeConstants"
import { QUESTION_TYPE_LABELS, type QuestionFormFieldValues, type QuestionType } from "@/features/questions/types/question.types"
import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

interface QuestionLeftColumnProps {
  questionType: QuestionType
  onTypeChange: (type: QuestionType) => void
  openSections: Set<string>
  toggleSection: (id: string) => void
  register: UseFormRegister<QuestionFormFieldValues>
  textError?: string
  answer: QuestionAnswerState
}

export function QuestionLeftColumn({ questionType, onTypeChange, openSections, toggleSection, register, textError, answer }: QuestionLeftColumnProps) {
  return (
    <div className="space-y-5">
      <QuestionFormSection title="Sual tipi" isOpen={openSections.has("type")} onToggle={() => toggleSection("type")}>
        <div className="p-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {getTypeConfig().map(({ type, label, icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => onTypeChange(type)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-lg border-2 p-3 text-xs font-medium transition-all",
                  questionType === type ? "border-brand-secondary bg-brand-row-selected text-brand-secondary" : "border-border text-muted-foreground hover:border-brand-secondary-light hover:text-foreground",
                )}
              >
                {icon}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </QuestionFormSection>

      <QuestionFormSection title="Sual mətni" isOpen={openSections.has("text")} onToggle={() => toggleSection("text")}>
        <div className="p-4">
          <Textarea rows={5} placeholder="Sualı bura yazın..." {...register("text")} />
          {textError && <p className="text-xs text-destructive mt-1.5">{textError}</p>}
        </div>
      </QuestionFormSection>

      <QuestionFormSection
        title={
          <span className="flex items-center gap-2">
            Cavab
            <span className={cn("text-xs font-normal px-2 py-0.5 rounded-full", TYPE_COLORS[questionType])}>{QUESTION_TYPE_LABELS[questionType]}</span>
          </span>
        }
        isOpen={openSections.has("answer")}
        onToggle={() => toggleSection("answer")}
      >
        <AnswerForm type={questionType} answer={answer} />
      </QuestionFormSection>

      <QuestionFormSection title="İzah (opsional)" isOpen={openSections.has("explanation")} onToggle={() => toggleSection("explanation")}>
        <div className="p-4">
          <p className="text-xs text-muted-foreground mb-3">Cavab açıqlandıqda göstərilə bilər.</p>
          <Textarea rows={3} placeholder="İzahı bura yazın..." {...register("explanation")} />
        </div>
      </QuestionFormSection>
    </div>
  )
}
