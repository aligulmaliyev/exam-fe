import { GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"
import { ScoreCircle } from "./ScoreCircle"
import type { SubmitAttemptResponse } from "@/features/exam-taking/types/attempt.types"

interface ExamResultScreenProps {
  result: SubmitAttemptResponse
  examTitle: string
}

export function ExamResultScreen({ result, examTitle }: ExamResultScreenProps) {
  const pct = Math.round(result.percentage)

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="h-12 bg-[var(--dark-nav-bg)] text-white flex items-center gap-3 px-4 shrink-0 border-b border-white/10">
        <div className="w-7 h-7 bg-brand-primary rounded-md flex items-center justify-center shrink-0">
          <GraduationCap className="w-4 h-4 text-white" />
        </div>
        <span className="text-sm font-medium truncate flex-1">{examTitle}</span>
      </div>

      <div className="flex-1 overflow-y-auto bg-[var(--exam-content-bg)]">
        <div className="max-w-md mx-auto py-14 px-4 space-y-6">
          <div className="bg-background rounded-2xl shadow-sm border p-8 text-center">
            <div className="flex justify-center mb-5">
              <ScoreCircle pct={result.showResult ? pct : 100} colorOverride={result.showResult ? undefined : "var(--color-brand-success)"} />
            </div>

            {result.showResult ? (
              <>
                <h2 className="text-2xl font-bold">{result.passed ? "Təbriklər!" : "Nəticə"}</h2>
                <p className={cn("text-lg font-semibold mt-1", result.passed ? "text-brand-success" : "text-brand-danger")}>
                  {result.passed ? "Keçdiniz" : "Keçmədiniz"}
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  Nəticə: {result.score} / {result.maxScore} bal ({pct}%)
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold">Təşəkkür edirik!</h2>
                <p className="text-muted-foreground text-sm mt-2">Cavablarınız qeydə alındı.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
