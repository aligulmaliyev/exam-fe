import { Input } from "@/components/ui/input"
import { LabeledSelect } from "@/components/shared/LabeledSelect"
import type { ProctorConfigValues } from "@/features/exams/schemas/examWizard.schema"
import { ProctorToggle, CardHeader } from "./ProctoringCard"

interface Props {
  pc: ProctorConfigValues
  setField: <K extends keyof ProctorConfigValues>(field: K, value: ProctorConfigValues[K]) => void
}

const ACTION_LABELS: Record<string, string> = {
  warn: "Yalnız xəbərdarlıq et",
  auto_submit: "Avtomatik təhvil ver",
  block: "Blokla",
}

export function ProctoringBehaviorSettings({ pc, setField }: Props) {
  return (
    <>
      <div className="border rounded-lg bg-card overflow-hidden">
        <CardHeader title="Vaxt davranışı" />
        <div className="px-4 divide-y">
          <ProctorToggle
            label="Vaxt bitdikdə avtomatik təhvil ver"
            description="Müddət bitdikdə imtahan avtomatik təhvil verilir"
            checked={pc?.autoSubmitOnTimeout ?? false}
            onChange={(v) => setField("autoSubmitOnTimeout", v)}
          />
          <ProctorToggle
            label="Vaxt xəbərdarlığı"
            description="Vaxt bitməzdən əvvəl xəbərdarlıq göstər"
            checked={pc?.warningEnabled ?? false}
            onChange={(v) => setField("warningEnabled", v)}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Qalan</span>
              <Input
                type="number"
                min={1}
                max={30}
                className="h-7 w-16 text-xs text-center"
                value={pc?.warningMinutes ?? 5}
                onChange={(e) => setField("warningMinutes", Number(e.target.value))}
              />
              <span className="text-xs text-muted-foreground">dəqiqədə</span>
            </div>
          </ProctorToggle>
        </div>
      </div>

      <div className="border rounded-lg bg-card overflow-hidden">
        <CardHeader title="Brauzer nəzarəti" />
        <div className="px-4 divide-y">
          <ProctorToggle
            label="Tab dəyişimini aşkarla"
            description="İştirakçı başqa tab-a keçdikdə qeydə alınır"
            checked={pc?.detectTabSwitch ?? false}
            onChange={(v) => setField("detectTabSwitch", v)}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-36 shrink-0">Maks. xəbərdarlıq</span>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  className="h-7 w-16 text-xs text-center"
                  value={pc?.maxTabSwitchWarnings ?? 3}
                  onChange={(e) => setField("maxTabSwitchWarnings", Number(e.target.value))}
                />
                <span className="text-xs text-muted-foreground">dəfə</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-36 shrink-0">Limit aşıldıqda</span>
                <LabeledSelect
                  className="h-7 text-xs flex-1"
                  value={pc?.tabSwitchAction ?? "warn"}
                  onChange={(v) => {
                    if (v) setField("tabSwitchAction", v as ProctorConfigValues["tabSwitchAction"])
                  }}
                  options={Object.entries(ACTION_LABELS).map(([val, lbl]) => ({ value: val, label: lbl }))}
                />
              </div>
            </div>
          </ProctorToggle>
          <ProctorToggle label="Kopyalama/yapışdırmanı blokla" description="Ctrl+C/V/X və sağ-klik menyusundan kopyalamanı əngəllə" checked={pc?.blockCopyPaste ?? false} onChange={(v) => setField("blockCopyPaste", v)} />
          <ProctorToggle label="Sağ klikı blokla" description="Kontekst menyusunun açılmasının qarşısını al" checked={pc?.blockRightClick ?? false} onChange={(v) => setField("blockRightClick", v)} />
          <ProctorToggle label="Klaviatura qısayollarını blokla" description="F12, Ctrl+Shift+I və s. developer qısayollarını əngəllə" checked={pc?.blockKeyboardShortcuts ?? false} onChange={(v) => setField("blockKeyboardShortcuts", v)} />
          <ProctorToggle label="Mətn seçimini blokla" description="Səhifədəki mətnin seçilməsinin qarşısını al" checked={pc?.blockTextSelection ?? false} onChange={(v) => setField("blockTextSelection", v)} />
          <ProctorToggle label="Tam ekran tələb et" description="İmtahan yalnız tam ekran rejimində davam edə bilər" checked={pc?.requireFullscreen ?? false} onChange={(v) => setField("requireFullscreen", v)} />
          <ProctorToggle label="Developer Tools aşkarla" description="Brauzer pəncərəsinin ölçü fərqindən DevTools açılışını aşkarla" checked={pc?.detectDevTools ?? false} onChange={(v) => setField("detectDevTools", v)} />
          <ProctorToggle label="Ekran görüntüsünü blokla" description="Print Screen düyməsini əngəllə" checked={pc?.blockPrintScreen ?? false} onChange={(v) => setField("blockPrintScreen", v)} />
        </div>
      </div>
    </>
  )
}
