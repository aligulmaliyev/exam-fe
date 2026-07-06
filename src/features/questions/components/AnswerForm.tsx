import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"
import type { QuestionType } from "@/features/questions/types/question.types"
import { McqEditor } from "@/features/questions/components/answer-editors/McqEditor"
import { TrueFalseEditor } from "@/features/questions/components/answer-editors/TrueFalseEditor"
import { FillBlankEditor } from "@/features/questions/components/answer-editors/FillBlankEditor"
import { ShortAnswerEditor } from "@/features/questions/components/answer-editors/ShortAnswerEditor"
import { EssayEditor } from "@/features/questions/components/answer-editors/EssayEditor"
import { MatchingEditor } from "@/features/questions/components/answer-editors/MatchingEditor"
import { OrderingEditor } from "@/features/questions/components/answer-editors/OrderingEditor"

interface AnswerFormProps {
  type: QuestionType
  answer: QuestionAnswerState
}

export function AnswerForm({ type, answer }: AnswerFormProps) {
  return (
    <div className="p-4 space-y-4">
      {type === "MCQ" && <McqEditor answer={answer} />}
      {type === "MULTI_SELECT" && <McqEditor answer={answer} multi />}
      {type === "TRUE_FALSE" && <TrueFalseEditor answer={answer} />}
      {type === "FILL_BLANK" && <FillBlankEditor answer={answer} />}
      {type === "SHORT_ANSWER" && <ShortAnswerEditor answer={answer} />}
      {type === "ESSAY" && <EssayEditor answer={answer} />}
      {type === "MATCHING" && <MatchingEditor answer={answer} />}
      {type === "ORDERING" && <OrderingEditor answer={answer} />}
    </div>
  )
}
