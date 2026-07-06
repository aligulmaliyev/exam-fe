import { useState } from "react"
import { ArrowLeft, Clock, HelpCircle, Users } from "lucide-react"
import { PageHeader } from "@/components/shared/PageHeader"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { EmptyState } from "@/components/shared/EmptyState"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { ErrorState } from "@/components/shared/ErrorState"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useExams } from "@/features/exams/hooks/useExams"
import { AttemptsTable } from "@/features/exams/components/AttemptsTable"
import type { Exam } from "@/features/exams/types/exam.types"

export function ResultsOverviewPage() {
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null)
  const { data: exams, isLoading, isError } = useExams({ page: 1, limit: 100 })

  if (selectedExam) {
    return (
      <div>
        <PageHeader
          title={selectedExam.title}
          description={`${selectedExam.attemptCount} nəticə`}
          action={
            <Button variant="outline" onClick={() => setSelectedExam(null)}>
              <ArrowLeft className="size-4" /> Bütün imtahanlar
            </Button>
          }
        />
        <div className="p-4 sm:p-6">
          <AttemptsTable examId={selectedExam.id} />
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader title="Nəticələr" description="Nəticələrinə baxmaq üçün bir imtahan seçin" />
      <div className="p-4 sm:p-6">
        {isLoading && <LoadingScreen />}
        {isError && <ErrorState message="İmtahanlar yüklənə bilmədi" />}

        {!isLoading && !isError && (!exams?.items.length ? (
          <EmptyState icon="ClipboardList" title="Hələ imtahan yoxdur" description="İmtahan yaradıb dərc etdikdə nəticələrə burada baxa biləcəksiniz" />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exams.items.map((exam) => (
              <Card key={exam.id} className="cursor-pointer transition-colors hover:border-brand-primary/50 hover:bg-muted/30" onClick={() => setSelectedExam(exam)}>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 font-semibold leading-snug">{exam.title}</h3>
                    <StatusBadge status={exam.status} />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <HelpCircle className="size-3.5" /> {exam.questionCount} sual
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" /> {exam.durationMinutes} dəq
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 border-t pt-3 text-sm">
                    <Users className="size-4 text-brand-primary" />
                    <span className="font-semibold">{exam.attemptCount}</span>
                    <span className="text-muted-foreground">nəticə</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
