import { AlertCircle } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface ExamSubmitModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  answered: number
  unanswered: number
  flaggedCount: number
  submitting: boolean
  onSubmit: () => void
}

export function ExamSubmitModal({ open, onOpenChange, answered, unanswered, flaggedCount, submitting, onSubmit }: ExamSubmitModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle>İmtahanı təhvil vermək istəyirsiniz?</AlertDialogTitle>
          <AlertDialogDescription className="sr-only">İmtahanı təhvil vermək istəyirsiniz?</AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
              <span className="text-xl font-bold text-green-700">{answered}</span>
              <span className="text-xs text-green-600">Cavablanıb</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-muted border">
              <span className="text-xl font-bold">{unanswered}</span>
              <span className="text-xs text-muted-foreground">Cavabsız</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900">
              <span className="text-xl font-bold text-orange-600">{flaggedCount}</span>
              <span className="text-xs text-orange-600">İşarələnib</span>
            </div>
          </div>
          {unanswered > 0 && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 text-sm text-yellow-800 dark:text-yellow-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{unanswered} sual cavabsız qalıb.</span>
            </div>
          )}
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>Geri qayıt</AlertDialogCancel>
          <AlertDialogAction className="bg-brand-success hover:bg-brand-success/90 text-white" onClick={onSubmit} disabled={submitting}>
            {submitting ? "Təhvil verilir..." : "Təhvil ver"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
