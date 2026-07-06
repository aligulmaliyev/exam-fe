import { Maximize } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FullscreenRequiredProps {
  onRequestFullscreen: () => void
}

export function FullscreenRequired({ onRequestFullscreen }: FullscreenRequiredProps) {
  return (
    <div className="fixed inset-0 z-200 bg-black/95 flex items-center justify-center p-4">
      <div className="bg-background rounded-xl p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Maximize className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-lg font-bold mb-2">Tam ekran tələb olunur</h2>
        <p className="text-sm text-muted-foreground mb-6">Bu imtahan yalnız tam ekran rejimində davam edə bilər.</p>
        <Button onClick={onRequestFullscreen} className="w-full">
          Tam ekrana keç
        </Button>
      </div>
    </div>
  )
}
