import type { AttemptQuestion, QuestionAnswerValue } from "@/features/exam-taking/types/attempt.types"
import { AnswerMCQ, AnswerMultiSelect } from "./QuestionAnswerChoices"
import { AnswerTrueFalse, AnswerFillBlank, AnswerShortAnswer, AnswerEssay } from "./QuestionAnswerInputs"
import { AnswerMatching } from "./QuestionAnswerMatching"
import { AnswerOrdering } from "./QuestionAnswerOrdering"

interface AnswerProps {
  question: AttemptQuestion
  value: QuestionAnswerValue
  onChange: (value: QuestionAnswerValue) => void
  readonly?: boolean
}

export function QuestionAnswer(props: AnswerProps) {
  switch (props.question.type) {
    case "MCQ":
      return <AnswerMCQ {...props} />
    case "MULTI_SELECT":
      return <AnswerMultiSelect {...props} />
    case "TRUE_FALSE":
      return <AnswerTrueFalse {...props} />
    case "FILL_BLANK":
      return <AnswerFillBlank {...props} />
    case "SHORT_ANSWER":
      return <AnswerShortAnswer {...props} />
    case "ESSAY":
      return <AnswerEssay {...props} />
    case "MATCHING":
      return <AnswerMatching {...props} />
    case "ORDERING":
      return <AnswerOrdering {...props} />
    default:
      return null
  }
}
