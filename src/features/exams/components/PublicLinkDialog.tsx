import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface PublicLinkDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  publicToken: string | null
}

export function PublicLinkDialog({ open, onOpenChange, publicToken }: PublicLinkDialogProps) {
  const [copied, setCopied] = useState(false)
  const link = publicToken ? `${window.location.origin}/${publicToken}` : ""

  async function handleCopy() {
    await navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>İmtahan linki</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          <Input readOnly value={link} />
          <Button type="button" variant="outline" onClick={handleCopy}>
            {copied ? <Check className="size-4 text-brand-success" /> : <Copy className="size-4" />}
          </Button>
        </div>
        <p className="mt-2 text-xs text-neutral-500">
          Bu linki iştirakçılarla paylaşın. Link açan hər kəs ad, soyad, telefon və sinfini yazaraq imtahana başlaya bilər.
        </p>
      </DialogContent>
    </Dialog>
  )
}
