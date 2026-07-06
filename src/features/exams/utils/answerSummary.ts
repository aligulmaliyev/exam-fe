import type { AttemptQuestionReview } from "@/features/exams/types/attemptAdmin.types"

function optionText(options: AttemptQuestionReview["options"], id: unknown) {
  return options?.find((o) => o.id === id)?.text ?? String(id ?? "-")
}

export function summarizeAnswer(q: AttemptQuestionReview): string {
  const a = q.studentAnswer
  if (!a || Object.keys(a).length === 0) return "Cavab verilməyib"

  switch (q.type) {
    case "MCQ":
      return optionText(q.options, a.selectedOptionId)
    case "MULTI_SELECT": {
      const ids = (a.selectedOptionIds as string[]) ?? []
      return ids.map((id) => optionText(q.options, id)).join(", ") || "-"
    }
    case "TRUE_FALSE":
      return a.value === true ? "Doğru" : a.value === false ? "Yanlış" : "-"
    case "FILL_BLANK": {
      const blanks = (a.blanks as { index: number; value: string }[]) ?? []
      return blanks.map((b) => b.value).join(" / ") || "-"
    }
    case "SHORT_ANSWER":
    case "ESSAY":
      return (a.text as string) || "-"
    case "MATCHING": {
      const pairs = (a.pairs as { left: string; right: string }[]) ?? []
      return pairs.map((p) => `${p.left} → ${p.right}`).join(", ") || "-"
    }
    case "ORDERING": {
      const order = (a.order as string[]) ?? []
      return order.map((id) => optionText(q.options, id)).join(" → ") || "-"
    }
    default:
      return "-"
  }
}

export function summarizeCorrectAnswer(q: AttemptQuestionReview): string {
  const c = q.correctAnswer
  if (!c) return "-"
  switch (q.type) {
    case "MCQ":
      return optionText(q.options, c.correctOptionId)
    case "MULTI_SELECT": {
      const ids = (c.correctOptionIds as string[]) ?? []
      return ids.map((id) => optionText(q.options, id)).join(", ")
    }
    case "TRUE_FALSE":
      return c.correct === true ? "Doğru" : c.correct === false ? "Yanlış" : "-"
    case "FILL_BLANK": {
      const blanks = (c.blanks as { index: number; answers: string[] }[]) ?? []
      return blanks.map((b) => b.answers.join("/")).join(" / ")
    }
    case "MATCHING": {
      const pairs = (c.pairs as { left: string; right: string }[]) ?? []
      return pairs.map((p) => `${p.left} → ${p.right}`).join(", ")
    }
    case "ORDERING": {
      const order = (c.correctOrder as string[]) ?? []
      return order.map((id) => optionText(q.options, id)).join(" → ")
    }
    default:
      return "Əl ilə qiymətləndirilir"
  }
}
