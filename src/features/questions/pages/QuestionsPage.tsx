import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Pencil, Plus, Trash2 } from "lucide-react"
import type { ColumnDef } from "@tanstack/react-table"
import { ActionBar } from "@/components/shared/ActionBar"
import { ListPageLayout } from "@/components/shared/ListPageLayout"
import { DataTable } from "@/components/shared/DataTable"
import { SearchInput } from "@/components/shared/SearchInput"
import { ConfirmDialog } from "@/components/shared/ConfirmDialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useDeleteQuestion, useQuestions } from "@/features/questions/hooks/useQuestions"
import { QUESTION_TYPE_LABELS, DIFFICULTY_LABELS, type Question } from "@/features/questions/types/question.types"

export function QuestionsPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState("")
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const { data, isLoading, isError } = useQuestions({ page: 1, limit: 100, search: search || undefined })
  const deleteMutation = useDeleteQuestion()

  const columns = useMemo<ColumnDef<Question>[]>(
    () => [
      { accessorKey: "text", header: "Sual", cell: (c) => <span className="line-clamp-1 max-w-md">{c.getValue<string>()}</span> },
      {
        accessorKey: "type",
        header: "Tip",
        cell: (c) => <Badge variant="secondary">{QUESTION_TYPE_LABELS[c.getValue<Question["type"]>()]}</Badge>,
      },
      { accessorKey: "difficulty", header: "Çətinlik", cell: (c) => DIFFICULTY_LABELS[c.getValue<Question["difficulty"]>()] },
      { accessorKey: "points", header: "Bal" },
      {
        id: "actions",
        header: "",
        cell: (c) => (
          <div className="flex justify-end gap-1">
            <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/questions/${c.row.original.id}/edit`)}>
              <Pencil className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setDeleteId(c.row.original.id)}>
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        ),
      },
    ],
    [navigate],
  )

  return (
    <ListPageLayout
      actionBar={
        <ActionBar
          title="Suallar"
          primaryActions={[{ label: "Yeni sual", icon: Plus, onClick: () => navigate("/admin/questions/create") }]}
        />
      }
    >
      <div className="mb-4 max-w-sm">
        <SearchInput value={search} onChange={setSearch} placeholder="Sual axtar..." />
      </div>

      <DataTable
        columns={columns}
        data={data?.items ?? []}
        isLoading={isLoading}
        emptyTitle={isError ? "Suallar yüklənə bilmədi" : "Hələ sual yoxdur"}
        emptyDescription={isError ? undefined : "İlk sualınızı yaradın"}
        emptyIcon="FileQuestion"
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        title="Sualı sil"
        description="Bu sual silinəcək. Əmin siniz?"
        confirmLabel="Sil"
        variant="destructive"
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </ListPageLayout>
  )
}
