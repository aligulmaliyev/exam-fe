import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TabSwitchWarningProps {
  count: number
  maxWarnings: number
  onReturn: () => void
}

export function TabSwitchWarning({ count, maxWarnings, onReturn }: TabSwitchWarningProps) {
  const remaining = Math.max(0, maxWarnings - count)
  const isLast = count >= maxWarnings

  return (
    <div className="fixed inset-0 z-200 bg-black/90 flex items-center justify-center p-4">
      <div className="bg-background rounded-xl p-8 max-w-sm w-full text-center shadow-2xl border border-red-200 dark:border-red-900">
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/50 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
        </div>

        <h2 className="text-lg font-bold mb-1">Diqqət!</h2>
        <p className="text-sm text-muted-foreground mb-5">Başqa tab-a keçdiniz ({count}-ci dəfə)</p>

        <div className="flex items-center justify-center gap-2 mb-5">
          {Array.from({ length: maxWarnings }).map((_, i) => (
            <div key={i} className={cn("w-3.5 h-3.5 rounded-full transition-colors", i < count ? "bg-red-500" : "bg-muted-foreground/20")} />
          ))}
        </div>

        <p className={cn("text-xs font-medium mb-5", isLast ? "text-red-600 dark:text-red-400" : "text-amber-600 dark:text-amber-400")}>
          {isLast ? "Bu son xəbərdarlıqdır — imtahan avtomatik təhvil veriləcək" : `${remaining} xəbərdarlıq qalıb`}
        </p>

        <Button onClick={onReturn} className="w-full" disabled={isLast}>
          İmtahana qayıt
        </Button>
      </div>
    </div>
  )
}
