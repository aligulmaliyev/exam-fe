import { useState } from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const KEYS = [
  ["C", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
]

export function ExamCalculator({ onClose }: { onClose: () => void }) {
  const [display, setDisplay] = useState("0")
  const [pending, setPending] = useState<{ val: string; op: string } | null>(null)
  const [justEvaled, setJustEvaled] = useState(false)

  function handleKey(key: string) {
    if (key === "C") {
      setDisplay("0")
      setPending(null)
      setJustEvaled(false)
      return
    }
    if (key === "±") {
      setDisplay((d) => (d.startsWith("-") ? d.slice(1) : "-" + d))
      return
    }
    if (key === "%") {
      setDisplay((d) => String(parseFloat(d) / 100))
      return
    }
    if (["÷", "×", "−", "+"].includes(key)) {
      setPending({ val: display, op: key })
      setJustEvaled(true)
      return
    }
    if (key === "=") {
      if (!pending) return
      const a = parseFloat(pending.val)
      const b = parseFloat(display)
      let result = 0
      if (pending.op === "÷") result = b !== 0 ? a / b : 0
      else if (pending.op === "×") result = a * b
      else if (pending.op === "−") result = a - b
      else if (pending.op === "+") result = a + b
      setDisplay(String(parseFloat(result.toFixed(10))))
      setPending(null)
      setJustEvaled(true)
      return
    }
    if (key === ".") {
      if (justEvaled) {
        setDisplay("0.")
        setJustEvaled(false)
        return
      }
      if (!display.includes(".")) setDisplay((d) => d + ".")
      return
    }
    if (justEvaled || display === "0") {
      setDisplay(key)
      setJustEvaled(false)
    } else {
      if (display.replace("-", "").length >= 12) return
      setDisplay((d) => d + key)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 w-56 bg-background border rounded-xl shadow-xl z-50 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/50">
        <span className="text-xs font-semibold">Kalkulyator</span>
        <button onClick={onClose} className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <X className="h-3 w-3" />
        </button>
      </div>

      <div className="px-3 py-2 text-right">
        <p className="text-xs text-muted-foreground h-4">{pending ? `${pending.val} ${pending.op}` : ""}</p>
        <p className="text-xl font-mono font-semibold truncate">{display}</p>
      </div>

      <div className="px-2 pb-2 space-y-1">
        {KEYS.map((row, ri) => (
          <div key={ri} className={cn("grid gap-1", row.length === 3 ? "grid-cols-3" : "grid-cols-4")}>
            {row.map((k) => {
              const isOp = ["÷", "×", "−", "+"].includes(k)
              const isEqual = k === "="
              const isClear = k === "C"
              return (
                <button
                  key={k}
                  onClick={() => handleKey(k)}
                  className={cn(
                    "h-9 rounded-lg text-sm font-medium transition-colors",
                    k === "0" && row.length === 3 && "col-span-1",
                    isOp && "bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20",
                    isEqual && "bg-brand-primary text-white hover:bg-brand-primary-light",
                    isClear && "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400 hover:bg-red-200",
                    !isOp && !isEqual && !isClear && "bg-muted hover:bg-muted/80",
                  )}
                >
                  {k}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
