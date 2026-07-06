import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Copy, Link2, Lock, MoreHorizontal, Pencil, RotateCcw, Plus, Trash2 } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"
import { ActionBar } from "@/components/shared/ActionBar"
import { ListPageLayout } from "@/components/shared/ListPageLayout"
import { DataTable } from "@/components/shared/DataTable"
import { ConfirmDialog } from "@/components/shared/ConfirmDialog"
import { StatusBadge } from "@/components/shared/StatusBadge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { formatDateTime } from "@/lib/utils"
import { useCloseExam, useDeleteExam, useDuplicateExam, useExams, usePublishExam, useReopenExam } from "@/features/exams/hooks/useExams"
import type { Exam } from "@/features/exams/types/exam.types"
import { PublicLinkDialog } from "@/features/exams/components/PublicLinkDialog"

export function ExamsPage() {
  const navigate = useNavigate()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [linkToken, setLinkToken] = useState<string | null>(null)
  const { data, isLoading, isError } = useExams({ page: 1, limit: 100 })
  const deleteMutation = useDeleteExam()
  const publishMutation = usePublishExam()
  const closeMutation = useCloseExam()
  const reopenMutation = useReopenExam()
  const duplicateMutation = useDuplicateExam()

  const columns = useMemo<ColumnDef<Exam>[]>(
    () => [
      { accessorKey: "title", header: "Başlıq", cell: (c) => <span className="line-clamp-1 max-w-xs font-medium">{c.getValue<string>()}</span> },
      { accessorKey: "status", header: "Status", cell: (c) => <StatusBadge status={c.getValue<string>()} /> },
      {
        id: "questions",
        header: "Suallar",
        cell: (c) => `${c.row.original.questionCount} sual / ${c.row.original.totalPoints} bal`,
      },
      { accessorKey: "durationMinutes", header: "Müddət", cell: (c) => `${c.getValue<number>()} dəq` },
      { accessorKey: "createdAt", header: "Yaradılıb", cell: (c) => <span className="text-muted-foreground">{formatDateTime(c.getValue<string>())}</span> },
      {
        id: "actions",
        header: "",
        cell: (c) => {
          const exam = c.row.original
          return (
            <div className="flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  {exam.status === "DRAFT" && (
                    <DropdownMenuItem onClick={() => publishMutation.mutate(exam.id)}>Dərc et</DropdownMenuItem>
                  )}
                  {exam.status === "PUBLISHED" && exam.publicToken && (
                    <DropdownMenuItem onClick={() => setLinkToken(exam.publicToken)}>
                      <Link2 /> Link
                    </DropdownMenuItem>
                  )}
                  {exam.status === "PUBLISHED" && (
                    <DropdownMenuItem onClick={() => closeMutation.mutate(exam.id)}>
                      <Lock /> Bağla
                    </DropdownMenuItem>
                  )}
                  {exam.status === "CLOSED" && (
                    <DropdownMenuItem onClick={() => reopenMutation.mutate(exam.id)}>
                      <RotateCcw /> Yenidən aktiv et
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => duplicateMutation.mutate(exam.id)}>
                    <Copy /> Kopyala
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate(`/admin/exams/${exam.id}/edit`)}>
                    <Pencil /> Redaktə et
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onClick={() => setDeleteId(exam.id)}>
                    <Trash2 /> Sil
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )
        },
      },
    ],
    [navigate, publishMutation, closeMutation, reopenMutation, duplicateMutation],
  )

  return (
    <ListPageLayout
      actionBar={
        <ActionBar
          title="İmtahanlar"
          primaryActions={[{ label: "Yeni imtahan", icon: Plus, onClick: () => navigate("/admin/exams/create") }]}
        />
      }
    >
      <DataTable
        columns={columns}
        data={data?.items ?? []}
        isLoading={isLoading}
        emptyTitle={isError ? "İmtahanlar yüklənə bilmədi" : "Hələ imtahan yoxdur"}
        emptyDescription={isError ? undefined : "İlk imtahanınızı yaradın"}
        emptyIcon="ClipboardList"
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="İmtahanı sil"
        description="Bu imtahan silinəcək. Əmin siniz?"
        confirmLabel="Sil"
        variant="destructive"
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />

      <PublicLinkDialog open={!!linkToken} onOpenChange={(open) => !open && setLinkToken(null)} publicToken={linkToken} />
    </ListPageLayout>
  )
}
