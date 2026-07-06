import { useState } from "react"
import { X } from "lucide-react"

export function ExamScratchpad({ onClose }: { onClose: () => void }) {
  const [text, setText] = useState("")

  return (
    <div className="fixed bottom-4 right-4 w-64 bg-background border rounded-xl shadow-xl z-50 overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/50 shrink-0">
        <span className="text-xs font-semibold">Qaralama</span>
        <button onClick={onClose} className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <X className="h-3 w-3" />
        </button>
      </div>
      <textarea
        className="flex-1 resize-none p-3 text-xs bg-background focus:outline-none min-h-32"
        placeholder="Qeydlərinizi bura yazın..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="px-3 py-1.5 border-t bg-muted/30">
        <p className="text-[10px] text-muted-foreground">Bu qeydlər yadda saxlanılmır</p>
      </div>
    </div>
  )
}
