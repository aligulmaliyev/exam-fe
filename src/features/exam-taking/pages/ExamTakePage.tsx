import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { ExamTopBar } from "@/features/exam-taking/components/ExamTopBar"
import { QuestionNavigator } from "@/features/exam-taking/components/QuestionNavigator"
import { ExamQuestionArea } from "@/features/exam-taking/components/ExamQuestionArea"
import { ExamFooterNav } from "@/features/exam-taking/components/ExamFooterNav"
import { ExamSubmitModal } from "@/features/exam-taking/components/ExamSubmitModal"
import { ExamResultScreen } from "@/features/exam-taking/components/ExamResultScreen"
import { ProctorWarningBar } from "@/features/exam-taking/components/ProctorWarningBar"
import { TabSwitchWarning } from "@/features/exam-taking/components/TabSwitchWarning"
import { FullscreenRequired } from "@/features/exam-taking/components/FullscreenRequired"
import { ExamCalculator } from "@/features/exam-taking/components/ExamCalculator"
import { ExamScratchpad } from "@/features/exam-taking/components/ExamScratchpad"
import { useAttemptTakeState } from "@/features/exam-taking/hooks/useAttemptTakeState"

export function ExamTakePage() {
  const s = useAttemptTakeState()

  if (s.phase === "loading") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 min-h-screen">
        <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground">Yüklənir...</p>
      </div>
    )
  }

  if (s.phase === "error") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 min-h-screen">
        <AlertCircle className="w-10 h-10 text-destructive" aria-hidden="true" />
        <p className="font-medium">Sessiya tapılmadı</p>
        <p className="text-sm text-muted-foreground text-center max-w-xs">
          Bu imtahan sessiyası etibarsızdır və ya vaxtı bitib.
        </p>
        <Button variant="outline" onClick={() => s.publicToken && s.navigate(`/${s.publicToken}`)}>
          Geri qayıt
        </Button>
      </div>
    )
  }

  if (s.phase === "result") {
    if (!s.result) return null
    return <ExamResultScreen result={s.result} examTitle={s.session?.examTitle ?? ""} />
  }

  if (!s.currentQuestion) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 min-h-screen">
        <AlertCircle className="w-10 h-10 text-destructive" />
        <p className="font-medium">Sual tapılmadı</p>
      </div>
    )
  }

  const currentAnswer = s.answers[s.currentQuestion.examQuestionId] ?? {}
  const isFlagged = s.flagged.has(s.currentQuestion.examQuestionId)
  const isLast = s.currentIdx === s.questions.length - 1

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <ExamTopBar
        title={s.session?.examTitle ?? ""}
        timeRemaining={s.timeLeft}
        onExit={() => s.setShowSubmitModal(true)}
        allowCalculator={s.proctorConfig.allowCalculator}
        allowScratchpad={s.proctorConfig.allowScratchpad}
        onToggleCalculator={() => s.setShowCalculator((v) => !v)}
        onToggleScratchpad={() => s.setShowScratchpad((v) => !v)}
      />

      <ProctorWarningBar proctorConfig={s.proctorConfig} tabSwitchCount={s.tabSwitchCount} violationCount={s.violationCount} />

      <Progress value={Math.round((s.answered / Math.max(s.questions.length, 1)) * 100)} className="h-0.5 rounded-none shrink-0" />

      <div className="flex flex-1 overflow-hidden">
        <ExamQuestionArea
          currentQuestion={s.currentQuestion}
          isFlagged={isFlagged}
          currentAnswer={currentAnswer}
          onFlagToggle={s.handleFlagToggle}
          onAnswerChange={s.handleAnswerChange}
          questionOfLabel={`Sual ${s.currentIdx + 1} / ${s.questions.length}`}
          pointsLabel={`${s.currentQuestion.points} bal`}
        />
        <QuestionNavigator questions={s.questions} currentIndex={s.currentIdx} onNavigate={s.goTo} answers={s.answers} flags={s.flagged} />
      </div>

      <div
        className={cn(
          "fixed bottom-20 right-4 z-50 flex items-center gap-1.5 bg-background border rounded-full px-3 py-1.5 text-xs text-muted-foreground shadow-sm transition-all duration-300",
          s.saveIndicator ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none",
        )}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
        Yadda saxlanıldı
      </div>

      <ExamFooterNav
        currentIdx={s.currentIdx}
        questionCount={s.questions.length}
        isLast={isLast}
        getQState={s.getQState}
        onGoTo={s.goTo}
        onOpenSubmit={() => s.setShowSubmitModal(true)}
      />

      <ExamSubmitModal
        open={s.showSubmitModal}
        onOpenChange={s.setShowSubmitModal}
        answered={s.answered}
        unanswered={s.unanswered}
        flaggedCount={s.flaggedCount}
        submitting={s.submitting}
        onSubmit={s.handleSubmit}
      />

      {s.showTabWarning && (
        <TabSwitchWarning count={s.tabSwitchCount} maxWarnings={s.proctorConfig.maxTabSwitchWarnings} onReturn={() => s.setShowTabWarning(false)} />
      )}
      {s.showFullscreenRequired && (
        <FullscreenRequired
          onRequestFullscreen={() => {
            document.documentElement.requestFullscreen?.().catch(() => {
              /* browser may deny */
            })
            s.setShowFullscreenRequired(false)
          }}
        />
      )}
      {s.showCalculator && <ExamCalculator onClose={() => s.setShowCalculator(false)} />}
      {s.showScratchpad && <ExamScratchpad onClose={() => s.setShowScratchpad(false)} />}
    </div>
  )
}
