import { useEffect, useMemo, useState } from "react"
import { useForm, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate, useParams } from "react-router-dom"
import { KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import { examWizardSchema, type ExamWizardValues } from "@/features/exams/schemas/examWizard.schema"
import { useCreateExam, useExam, usePublishExam, useUpdateExam } from "@/features/exams/hooks/useExams"
import { useExamQuestionManager } from "@/features/exams/hooks/useExamQuestionManager"
import type { Question } from "@/features/questions/types/question.types"
import { PROCTOR_TEMPLATES } from "@/features/exam-taking/types/examProctor.types"

export const WIZARD_STEP_FIELDS: (keyof ExamWizardValues)[][] = [
  ["title", "durationMinutes", "passMark"],
  ["questionIds"],
  [],
  [],
  [],
]

export function useExamWizardState() {
  const { id } = useParams<{ id: string }>()
  const isEdit = !!id
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [maxReachedStep, setMaxReachedStep] = useState(0)
  const { data: existing, isLoading } = useExam(id)

  const sortedExistingQuestions = useMemo(
    () => (existing ? [...existing.questions].sort((a, b) => a.orderIndex - b.orderIndex) : []),
    [existing],
  )
  const editModeQuestions = useMemo<Question[]>(
    () =>
      sortedExistingQuestions.map((q) => ({
        id: q.questionId,
        type: q.type as Question["type"],
        difficulty: "MEDIUM",
        text: q.text,
        points: q.points,
        options: null,
        correctAnswer: null,
        explanation: null,
        tags: null,
        subject: null,
        active: true,
      })),
    [sortedExistingQuestions],
  )
  const { mutate: createExam, isPending: creating } = useCreateExam()
  const { mutate: updateExam, isPending: updating } = useUpdateExam()
  const { mutate: publishExam, isPending: publishing } = usePublishExam()

  const form = useForm<ExamWizardValues>({
    resolver: zodResolver(examWizardSchema) as Resolver<ExamWizardValues>,
    defaultValues: {
      title: "",
      description: "",
      durationMinutes: 30,
      passMark: 50,
      shuffleQuestions: true,
      shuffleOptions: true,
      showResultToParticipant: false,
      questionIds: [],
      proctorConfig: PROCTOR_TEMPLATES.none,
    },
  })

  const qm = useExamQuestionManager({ form, editModeQuestions, poolQuestions: [] })

  useEffect(() => {
    if (!existing) return
    form.reset({
      title: existing.title,
      description: existing.description ?? "",
      durationMinutes: existing.durationMinutes,
      passMark: existing.passMark,
      shuffleQuestions: existing.shuffleQuestions,
      shuffleOptions: existing.shuffleOptions,
      showResultToParticipant: existing.showResultToParticipant,
      questionIds: existing.questions.map((q) => q.questionId),
      proctorConfig:
        existing.proctorConfig && Object.keys(existing.proctorConfig).length > 0
          ? (existing.proctorConfig as unknown as ExamWizardValues["proctorConfig"])
          : PROCTOR_TEMPLATES.none,
    })
    qm.setExamQuestionOrder(sortedExistingQuestions.map((q) => q.questionId))
    const overrides: Record<string, number> = {}
    for (const q of sortedExistingQuestions) overrides[q.questionId] = q.points
    qm.setQuestionPointsOverride(overrides)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  async function goToStep(target: number) {
    if (target > step) {
      const fields = WIZARD_STEP_FIELDS[step] ?? []
      const valid = fields.length === 0 || (await form.trigger(fields))
      if (!valid) return
      const next = Math.min(target, WIZARD_STEP_FIELDS.length - 1)
      setStep(next)
      setMaxReachedStep((prev) => Math.max(prev, next))
    } else {
      setStep(target)
    }
  }

  function buildPayload(values: ExamWizardValues) {
    return { ...values, description: values.description || null, questionIds: qm.examQuestionOrder }
  }

  function handleSaveDraft() {
    const values = form.getValues()
    const payload = buildPayload(values)
    if (isEdit && id) {
      updateExam({ id, payload }, { onSuccess: () => navigate("/admin/exams") })
    } else {
      createExam(payload, { onSuccess: () => navigate("/admin/exams") })
    }
  }

  function handlePublish() {
    const values = form.getValues()
    const payload = buildPayload(values)
    if (isEdit && id) {
      updateExam({ id, payload }, { onSuccess: () => publishExam(id, { onSuccess: () => navigate("/admin/exams") }) })
    } else {
      createExam(payload, {
        onSuccess: (created) => publishExam(created.id, { onSuccess: () => navigate("/admin/exams") }),
      })
    }
  }

  return {
    id,
    isEdit,
    isLoading,
    navigate,
    form,
    step,
    maxReachedStep,
    goToStep,
    sensors,
    ...qm,
    saving: creating || updating,
    publishing,
    handleSaveDraft,
    handlePublish,
  }
}
