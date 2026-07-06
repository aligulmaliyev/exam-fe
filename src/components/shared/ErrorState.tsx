import { AlertCircle, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title,
  message,
  onRetry,
  className,
}: ErrorStateProps) {
  const displayTitle = title ?? "Xəta baş verdi"
  const displayMessage = message ?? "Məlumatları yükləmək mümkün olmadı"

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 text-center",
        className
      )}
    >
      <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-3">
        <AlertCircle className="h-6 w-6 text-destructive/70" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-foreground mb-1">{displayTitle}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-4">{displayMessage}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
          Yenidən cəhd et
        </Button>
      )}
    </div>
  )
}
