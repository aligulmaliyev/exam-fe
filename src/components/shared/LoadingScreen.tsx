import { Loader2 } from "lucide-react"

export function LoadingScreen() {
  return (
    <div role="status" aria-label="Yüklənir..." className="min-h-screen flex flex-col items-center justify-center gap-3 bg-background">
      <Loader2 className="w-8 h-8 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm text-muted-foreground">Yüklənir...</p>
    </div>
  )
}

export function LoadingSpinner({ className }: { className?: string }) {
  return <Loader2 className={className ?? "w-5 h-5 animate-spin"} />
}
