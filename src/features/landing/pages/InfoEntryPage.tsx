import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { Resolver } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { GraduationCap } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { ErrorState } from "@/components/shared/ErrorState"
import { LabeledSelect } from "@/components/shared/LabeledSelect"
import { GRADE_OPTIONS } from "@/lib/constants"
import { attemptService } from "@/features/exam-taking/services/attempt.service"
import { useAttemptStore } from "@/stores/attemptStore"
import { infoEntrySchema, type InfoEntryFormValues } from "@/features/landing/schemas/infoEntry.schema"

export function InfoEntryPage() {
  const { publicToken } = useParams<{ publicToken: string }>()
  const navigate = useNavigate()
  const setAttempt = useAttemptStore((s) => s.setAttempt)
  const [submitting, setSubmitting] = useState(false)

  const { data: exam, isLoading, isError } = useQuery({
    queryKey: ["public-exam", publicToken],
    queryFn: () => attemptService.getPublicExam(publicToken as string),
    enabled: !!publicToken,
    retry: false,
  })

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<InfoEntryFormValues>({ resolver: zodResolver(infoEntrySchema) as Resolver<InfoEntryFormValues>, defaultValues: { grade: "" } })

  async function onSubmit(values: InfoEntryFormValues) {
    if (!publicToken) return
    setSubmitting(true)
    // Fullscreen must be requested inside the same user-gesture click as navigation.
    document.documentElement.requestFullscreen?.().catch(() => {})
    try {
      const res = await attemptService.startAttempt(publicToken, values)
      setAttempt({
        attemptId: res.attemptId,
        attemptToken: res.attemptToken,
        publicToken,
        expiresAt: res.expiresAt,
        session: res,
      })
      navigate(`/${publicToken}/attempt/${res.attemptId}`)
    } catch {
      toast.error("İmtahana başlamaq mümkün olmadı. Yenidən cəhd edin.")
      setSubmitting(false)
    }
  }

  if (isLoading) return <LoadingScreen />

  if (isError || !exam) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--exam-content-bg)] px-4">
        <ErrorState title="İmtahan tapılmadı" message="Bu link etibarsızdır və ya imtahan artıq bağlanıb." />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--exam-content-bg)] px-4">
      <Card className="w-full max-w-md">
        <CardContent>
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex size-11 items-center justify-center rounded-lg bg-brand-primary">
              <GraduationCap className="size-6 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-foreground">{exam.title}</h1>
            {exam.description && <p className="mt-1 text-sm text-muted-foreground">{exam.description}</p>}
            <p className="mt-2 text-xs text-muted-foreground">
              {exam.questionCount} sual · {exam.durationMinutes} dəqiqə
            </p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="firstName">Ad</Label>
                <Input id="firstName" {...register("firstName")} />
                {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lastName">Soyad</Label>
                <Input id="lastName" {...register("lastName")} />
                {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">Telefon nömrəsi</Label>
              <Input id="phone" placeholder="050 123 45 67" {...register("phone")} />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="grade">Sinif</Label>
              <LabeledSelect
                value={watch("grade") ?? ""}
                onChange={(v) => setValue("grade", v, { shouldValidate: true })}
                options={GRADE_OPTIONS}
                placeholder="Sinif seçin"
              />
              {errors.grade && <p className="text-xs text-destructive">{errors.grade.message}</p>}
            </div>

            <Button type="submit" size="lg" disabled={submitting} className="mt-2">
              {submitting ? "Başlanır..." : "Davam et"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
