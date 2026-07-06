import type { QuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"

export function TrueFalseEditor({ answer }: { answer: QuestionAnswerState }) {
  const { correctBoolean, setCorrectBoolean } = answer
  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={() => setCorrectBoolean(true)}
        className={`flex-1 py-6 rounded-xl border-2 font-semibold text-xl transition-all ${correctBoolean === true ? "border-green-500 bg-green-50 text-green-700" : "border-muted hover:border-green-300"}`}
      >
        Doğru
      </button>
      <button
        type="button"
        onClick={() => setCorrectBoolean(false)}
        className={`flex-1 py-6 rounded-xl border-2 font-semibold text-xl transition-all ${correctBoolean === false ? "border-red-500 bg-red-50 text-red-700" : "border-muted hover:border-red-300"}`}
      >
        Yanlış
      </button>
    </div>
  )
}
