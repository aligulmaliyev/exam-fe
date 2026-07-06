import { useMemo, useState } from "react"
import { Eye } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { ErrorState } from "@/components/shared/ErrorState"
import { DataTable } from "@/components/shared/DataTable"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { LabeledSelect } from "@/components/shared/LabeledSelect"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatDateTime } from "@/lib/utils"
import { useExamAttempts } from "@/features/exams/hooks/useExamAttempts"
import { AttemptDetailDialog } from "@/features/exams/components/AttemptDetailDialog"
import type { AttemptSummary } from "@/features/exams/types/attemptAdmin.types"

interface AttemptsTableProps {
  examId: string | undefined
}

export function AttemptsTable({ examId }: AttemptsTableProps) {
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(null)
  const [gradeFilter, setGradeFilter] = useState("")
  const { data: attempts, isLoading, isError } = useExamAttempts(examId)

  const gradeOptions = useMemo(() => {
    const grades = Array.from(new Set((attempts ?? []).map((a) => a.participantGrade))).sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true }),
    )
    return [{ value: "", label: "Bütün siniflər" }, ...grades.map((g) => ({ value: g, label: g }))]
  }, [attempts])

  const filteredAttempts = useMemo(
    () => (gradeFilter ? (attempts ?? []).filter((a) => a.participantGrade === gradeFilter) : attempts ?? []),
    [attempts, gradeFilter],
  )

  const columns = useMemo<ColumnDef<AttemptSummary>[]>(
    () => [
      {
        id: "participant",
        header: "İştirakçı",
        cell: (c) => (
          <div>
            <p className="font-medium">
              {c.row.original.participantFirstName} {c.row.original.participantLastName}
            </p>
            <p className="text-xs text-muted-foreground">{c.row.original.participantPhone}</p>
          </div>
        ),
      },
      { accessorKey: "participantGrade", header: "Sinif" },
      {
        id: "score",
        header: "Nəticə",
        cell: (c) => {
          const a = c.row.original
          return (
            <div className="flex items-center gap-1.5">
              <span>{a.score === null ? "-" : `${a.score} / ${a.maxScore} (${a.percentage}%)`}</span>
              {!!a.pendingManualGrading && (
                <Badge variant="destructive" className="whitespace-nowrap">
                  {a.pendingManualGrading} qiymətləndirilməyib
                </Badge>
              )}
            </div>
          )
        },
      },
      {
        id: "passed",
        header: "Keçib?",
        cell: (c) => {
          const passed = c.row.original.passed
          if (passed === null) return "-"
          return <StatusBadge status={passed} />
        },
      },
      { accessorKey: "status", header: "Status", cell: (c) => <StatusBadge status={c.getValue<string>()} /> },
      {
        id: "integrity",
        header: "Etibarlılıq",
        cell: (c) => {
          const score = c.row.original.integrityScore
          if (score === null) return <span className="text-muted-foreground">-</span>
          const color = score >= 80 ? "text-brand-success" : score >= 50 ? "text-amber-600" : "text-brand-danger"
          return <span className={`font-medium ${color}`}>{score}%</span>
        },
      },
      {
        accessorKey: "submittedAt",
        header: "Təhvil vaxtı",
        cell: (c) => {
          const value = c.getValue<string | null>()
          return <span className="text-muted-foreground">{value ? formatDateTime(value) : "-"}</span>
        },
      },
      {
        id: "actions",
        header: "",
        cell: (c) => (
          <Button variant="ghost" size="icon" onClick={() => setSelectedAttemptId(c.row.original.id)}>
            <Eye className="size-4" />
          </Button>
        ),
      },
    ],
    [],
  )

  return (
    <>
      {isLoading && <LoadingScreen />}
      {isError && <ErrorState message="Nəticələr yüklənə bilmədi" />}
      {!isLoading && !isError && (
        <>
          {!!attempts?.length && (
            <div className="mb-4 max-w-xs">
              <LabeledSelect value={gradeFilter} onChange={setGradeFilter} options={gradeOptions} placeholder="Sinif üzrə filtrlə" />
            </div>
          )}
          <DataTable
            columns={columns}
            data={filteredAttempts}
            emptyTitle={attempts?.length ? "Bu sinifdə nəticə yoxdur" : "Hələ heç kim imtahan verməyib"}
            emptyDescription={attempts?.length ? "Başqa sinif seçin" : "İştirakçılar linki açdıqda nəticələr burada görünəcək"}
            emptyIcon="ClipboardList"
          />
        </>
      )}

      {examId && <AttemptDetailDialog examId={examId} attemptId={selectedAttemptId} onOpenChange={(open) => !open && setSelectedAttemptId(null)} />}
    </>
  )
}
