import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { Resolver } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { z } from "zod"
import { toast } from "sonner"
import { ActionBar } from "@/components/shared/ActionBar"
import { ConfirmDialog } from "@/components/shared/ConfirmDialog"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { QuestionLeftColumn } from "@/features/questions/components/QuestionLeftColumn"
import { QuestionMetadataCard } from "@/features/questions/components/QuestionMetadataCard"
import { QuestionLivePreviewCard } from "@/features/questions/components/QuestionLivePreviewCard"
import { useQuestionAnswerState } from "@/features/questions/hooks/useQuestionAnswerState"
import { buildQuestionPayload } from "@/features/questions/utils/buildQuestionPayload"
import { useCreateQuestion, useQuestion, useUpdateQuestion } from "@/features/questions/hooks/useQuestions"
import type { Difficulty, QuestionType } from "@/features/questions/types/question.types"

const formSchema = z.object({
  type: z.custom<QuestionType>(),
  difficulty: z.custom<Difficulty>(),
  text: z.string().min(1, "Sual mətni boş ola bilməz"),
  points: z.coerce.number().min(1, "Bal 1-dən az ola bilməz").max(100, "Bal 100-dən çox ola bilməz"),
  subject: z.string().optional(),
  explanation: z.string().optional(),
})

type FormValues = z.infer<typeof formSchema>

export function QuestionFormPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id
  const { data: existing, isLoading } = useQuestion(id)
  const createMutation = useCreateQuestion()
  const updateMutation = useUpdateQuestion()
  const answer = useQuestionAnswerState()

  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["type", "text", "answer"]))
  const [pendingTypeChange, setPendingTypeChange] = useState<QuestionType | null>(null)

  function toggleSection(id: string) {
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema) as Resolver<FormValues>,
    defaultValues: { type: "MCQ", difficulty: "EASY", points: 10 },
  })

  const type = watch("type")
  const difficulty = watch("difficulty")
  const text = watch("text")
  const points = watch("points")

  useEffect(() => {
    if (existing) {
      reset({
        type: existing.type,
        difficulty: existing.difficulty,
        text: existing.text,
        points: existing.points,
        subject: existing.subject ?? "",
        explanation: existing.explanation ?? "",
      })
      answer.loadFromQuestion(existing.type, existing.options, existing.correctAnswer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing, reset])

  function hasAnswerData() {
    return (
      answer.options.some((o) => o.text) ||
      !!answer.correctOptionId ||
      answer.correctOptionIds.length > 0 ||
      answer.blanks.some((b) => !!b.answers) ||
      answer.pairs.some((p) => !!p.left) ||
      answer.orderItems.some((o) => !!o.text) ||
      answer.keywords.length > 0
    )
  }

  function handleTypeChange(newType: QuestionType) {
    if (newType === type) return
    if (hasAnswerData()) {
      setPendingTypeChange(newType)
      return
    }
    setValue("type", newType)
  }

  function confirmTypeChange() {
    if (pendingTypeChange) {
      setValue("type", pendingTypeChange)
      answer.resetForType()
    }
    setPendingTypeChange(null)
  }

  function onSubmit(values: FormValues) {
    const payload = buildQuestionPayload(values, answer)
    if (isEdit && id) {
      updateMutation.mutate({ id, payload }, { onSuccess: () => navigate("/admin/questions") })
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => navigate("/admin/questions"),
        onError: () => toast.error("Sual yaradıla bilmədi"),
      })
    }
  }

  if (isEdit && isLoading) return <LoadingScreen />

  const isPending = createMutation.isPending || updateMutation.isPending

  return (
    <div className="flex flex-col h-full">
      <ActionBar
        title={isEdit ? "Sualı redaktə et" : "Yeni sual"}
        secondaryActions={[{ label: "Geri", onClick: () => navigate("/admin/questions"), variant: "ghost" }]}
        primaryActions={[
          { label: isPending ? "Saxlanılır..." : isEdit ? "Yenilə" : "Yadda saxla", onClick: () => void handleSubmit(onSubmit)(), disabled: isPending },
        ]}
      />

      <div className="flex-1 overflow-auto px-4 py-4 sm:px-6 sm:py-6">
        {Object.keys(errors).length > 0 && (
          <div className="mb-5 rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            <p className="font-semibold mb-1">Formada xəta var</p>
            <ul className="list-disc list-inside space-y-0.5 text-xs">
              {Object.entries(errors).map(([key, error]) =>
                error?.message ? <li key={key}>{String(error.message)}</li> : null,
              )}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
            <QuestionLeftColumn
              questionType={type}
              onTypeChange={handleTypeChange}
              openSections={openSections}
              toggleSection={toggleSection}
              register={register}
              textError={errors.text?.message}
              answer={answer}
            />

            <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
              <QuestionMetadataCard difficulty={difficulty} onDifficultyChange={(d) => setValue("difficulty", d)} register={register} />
              <QuestionLivePreviewCard type={type} difficulty={difficulty} text={text} points={points} answer={answer} />
            </div>
          </div>
        </form>
      </div>

      <ConfirmDialog
        open={pendingTypeChange !== null}
        onOpenChange={(open) => !open && setPendingTypeChange(null)}
        title="Sual tipini dəyişmək"
        description="Sual tipini dəyişsəniz, daxil etdiyiniz cavab məlumatları sıfırlanacaq. Davam etmək istəyirsiniz?"
        confirmLabel="Dəyiş"
        variant="destructive"
        onConfirm={confirmTypeChange}
      />
    </div>
  )
}
