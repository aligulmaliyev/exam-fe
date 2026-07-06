import { ArrowLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { WizardNav, STEPS } from "@/features/exams/components/wizard/WizardNav"
import { StepInfo } from "@/features/exams/components/wizard/StepInfo"
import { StepQuestions } from "@/features/exams/components/wizard/StepQuestions"
import { StepSettings } from "@/features/exams/components/wizard/StepSettings"
import { StepProctoring } from "@/features/exams/components/wizard/StepProctoring"
import { StepReview } from "@/features/exams/components/wizard/StepReview"
import { useExamWizardState } from "@/features/exams/hooks/useExamWizardState"

export function ExamFormPage() {
  const s = useExamWizardState()

  if (s.isEdit && s.isLoading) return <LoadingScreen />

  const values = s.form.watch()

  return (
    <div className="flex flex-col h-full">
      <WizardNav step={s.step} maxReachedStep={s.maxReachedStep} saving={s.saving} onBack={() => s.navigate("/admin/exams")} onStepClick={s.goToStep} onSaveDraft={s.handleSaveDraft} />

      <form className="flex-1 overflow-hidden flex flex-col" onSubmit={(e) => e.preventDefault()}>
        {s.step === 0 && <StepInfo register={s.form.register} watch={s.form.watch} setValue={s.form.setValue} errors={s.form.formState.errors} />}

        {s.step === 1 && (
          <StepQuestions
            examQuestions={s.examQuestions}
            examQuestionOrder={s.examQuestionOrder}
            totalPoints={s.totalPoints}
            questionPointsOverride={s.questionPointsOverride}
            watchedQuestionIds={values.questionIds}
            sensors={s.sensors}
            onTogglePoolQuestion={s.togglePoolQuestion}
            onRemoveFromExam={s.removeFromExam}
            onPointsChange={(qid, pts) => s.setQuestionPointsOverride((prev) => ({ ...prev, [qid]: pts }))}
            onDragEnd={s.handleDragEnd}
            questionIdsError={s.form.formState.errors.questionIds?.message}
          />
        )}

        {s.step === 2 && <StepSettings watch={s.form.watch} setValue={s.form.setValue} />}

        {s.step === 3 && <StepProctoring control={s.form.control} setValue={s.form.setValue} />}

        {s.step === 4 && (
          <StepReview
            examQuestions={s.examQuestions}
            questionPointsOverride={s.questionPointsOverride}
            totalPoints={s.totalPoints}
            title={values.title}
            durationMinutes={values.durationMinutes}
            passMark={values.passMark}
            shuffleQuestions={values.shuffleQuestions}
            shuffleOptions={values.shuffleOptions}
            showResultToParticipant={values.showResultToParticipant}
            onPublish={s.handlePublish}
            onSaveDraft={s.handleSaveDraft}
            saving={s.saving}
            publishing={s.publishing}
          />
        )}

        <div className="shrink-0 border-t bg-background px-4 py-2.5 flex items-center justify-between gap-2">
          <Button type="button" variant="outline" size="sm" className="h-8 text-xs gap-1" onClick={() => (s.step === 0 ? s.navigate("/admin/exams") : s.goToStep(s.step - 1))}>
            <ArrowLeft className="w-3.5 h-3.5" />
            {s.step === 0 ? "İmtina et" : "Əvvəlki"}
          </Button>
          <span className="text-xs text-muted-foreground">
            Addım {s.step + 1} / {STEPS.length}
          </span>
          {s.step < STEPS.length - 1 ? (
            <Button type="button" size="sm" className="h-8 text-xs gap-1 bg-brand-primary hover:bg-brand-primary-light text-white" onClick={() => s.goToStep(s.step + 1)}>
              Növbəti
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          ) : (
            <div className="w-20" />
          )}
        </div>
      </form>
    </div>
  )
}
