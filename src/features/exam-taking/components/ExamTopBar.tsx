import { Calculator, GraduationCap, NotebookPen, X } from "lucide-react"
import { ExamTimer } from "./ExamTimer"

interface ExamTopBarProps {
  title: string
  timeRemaining: number
  onExit: () => void
  allowCalculator?: boolean
  allowScratchpad?: boolean
  onToggleCalculator?: () => void
  onToggleScratchpad?: () => void
}

export function ExamTopBar({ title, timeRemaining, onExit, allowCalculator, allowScratchpad, onToggleCalculator, onToggleScratchpad }: ExamTopBarProps) {
  return (
    <div className="h-12 bg-[var(--dark-nav-bg)] text-white flex items-center gap-3 px-4 shrink-0 border-b border-white/10">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-7 h-7 bg-brand-primary rounded-md flex items-center justify-center shrink-0">
          <GraduationCap className="w-4 h-4 text-white" />
        </div>
        <span className="text-sm font-medium truncate max-w-[240px] sm:max-w-[380px]">{title}</span>
      </div>

      <div className="flex-1" />

      {allowCalculator && (
        <button
          type="button"
          onClick={onToggleCalculator}
          className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white px-2.5 py-1.5 rounded hover:bg-white/10 transition-colors shrink-0"
          aria-label="Kalkulyator"
        >
          <Calculator className="h-4 w-4" />
        </button>
      )}

      {allowScratchpad && (
        <button
          type="button"
          onClick={onToggleScratchpad}
          className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white px-2.5 py-1.5 rounded hover:bg-white/10 transition-colors shrink-0"
          aria-label="Qaralama"
        >
          <NotebookPen className="h-4 w-4" />
        </button>
      )}

      <ExamTimer timeRemaining={timeRemaining} />

      <button
        type="button"
        onClick={onExit}
        className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white px-2.5 py-1.5 rounded hover:bg-white/10 transition-colors ml-1 shrink-0"
        aria-label="İmtahandan çıx"
      >
        <X className="h-4 w-4" />
        <span className="hidden sm:inline">Çıx</span>
      </button>
    </div>
  )
}
