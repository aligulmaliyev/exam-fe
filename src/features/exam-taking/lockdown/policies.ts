import type { ExamProctorConfig, ProctorEvent } from "@/features/exam-taking/types/examProctor.types"

type LockdownReport = (event: Omit<ProctorEvent, "id">) => void
type Cleanup = () => void

export function applyTabSwitchPolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.detectTabSwitch) return null
  const cleanups: Cleanup[] = []

  const onVisibility = () => {
    if (document.hidden) {
      report({ type: "TAB_SWITCH", message: "Başqa tab-a keçdiniz", timestamp: new Date().toISOString(), severity: "high" })
    }
  }
  document.addEventListener("visibilitychange", onVisibility)
  cleanups.push(() => document.removeEventListener("visibilitychange", onVisibility))

  const onBlur = () => {
    report({ type: "WINDOW_BLUR", message: "Pəncərə fokusu itirildi", timestamp: new Date().toISOString(), severity: "medium" })
  }
  window.addEventListener("blur", onBlur)
  cleanups.push(() => window.removeEventListener("blur", onBlur))

  return () => cleanups.forEach((fn) => fn())
}

export function applyCopyPastePolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.blockCopyPaste) return null

  const onCopy = (e: ClipboardEvent) => {
    e.preventDefault()
    report({ type: "COPY_ATTEMPT", message: "Kopyalama cəhdi", timestamp: new Date().toISOString(), severity: "medium" })
  }
  const onPaste = (e: ClipboardEvent) => {
    e.preventDefault()
    report({ type: "PASTE_ATTEMPT", message: "Yapışdırma cəhdi", timestamp: new Date().toISOString(), severity: "medium" })
  }
  const onCut = (e: ClipboardEvent) => {
    e.preventDefault()
    report({ type: "CUT_ATTEMPT", message: "Kəsmə cəhdi", timestamp: new Date().toISOString(), severity: "medium" })
  }

  document.addEventListener("copy", onCopy)
  document.addEventListener("paste", onPaste)
  document.addEventListener("cut", onCut)

  return () => {
    document.removeEventListener("copy", onCopy)
    document.removeEventListener("paste", onPaste)
    document.removeEventListener("cut", onCut)
  }
}

export function applyRightClickPolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.blockRightClick) return null

  const onContextMenu = (e: MouseEvent) => {
    e.preventDefault()
    report({ type: "RIGHT_CLICK", message: "Sağ klik cəhdi", timestamp: new Date().toISOString(), severity: "low" })
  }
  document.addEventListener("contextmenu", onContextMenu)
  return () => document.removeEventListener("contextmenu", onContextMenu)
}

export function applyKeyboardShortcutsPolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.blockKeyboardShortcuts) return null

  const BLOCKED_CTRL = ["c", "v", "x", "a", "p", "s", "u"]
  const BLOCKED_CTRL_SHIFT = ["i", "j", "c"]

  const onKeyDown = (e: KeyboardEvent) => {
    const isBlocked =
      (e.ctrlKey && BLOCKED_CTRL.includes(e.key.toLowerCase())) ||
      (e.ctrlKey && e.shiftKey && BLOCKED_CTRL_SHIFT.includes(e.key.toLowerCase())) ||
      e.key === "F12" ||
      (e.ctrlKey && e.key === "F5") ||
      (e.altKey && e.key === "Tab")

    if (isBlocked) {
      e.preventDefault()
      e.stopPropagation()
      report({
        type: "KEYBOARD_SHORTCUT",
        message: "Klaviatura qısayolu cəhdi",
        detail: `${e.ctrlKey ? "Ctrl+" : ""}${e.altKey ? "Alt+" : ""}${e.shiftKey ? "Shift+" : ""}${e.key}`,
        timestamp: new Date().toISOString(),
        severity: "medium",
      })
    }
  }
  document.addEventListener("keydown", onKeyDown, true)
  return () => document.removeEventListener("keydown", onKeyDown, true)
}

export function applyTextSelectionPolicy(s: ExamProctorConfig): Cleanup | null {
  if (!s.blockTextSelection) return null
  const onSelectStart = (e: Event) => e.preventDefault()
  document.addEventListener("selectstart", onSelectStart)
  return () => document.removeEventListener("selectstart", onSelectStart)
}

export function applyDevToolsPolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.detectDevTools) return null

  let lastFired = 0
  const THRESHOLD = 160
  const DEBOUNCE_MS = 5000

  const detect = () => {
    const widthDiff = window.outerWidth - window.innerWidth
    const heightDiff = window.outerHeight - window.innerHeight
    if (widthDiff > THRESHOLD || heightDiff > THRESHOLD) {
      const now = Date.now()
      if (now - lastFired > DEBOUNCE_MS) {
        lastFired = now
        report({ type: "DEVTOOLS_OPEN", message: "Developer Tools açıldı", timestamp: new Date().toISOString(), severity: "high" })
      }
    }
  }
  const intervalId = setInterval(detect, 2000)
  return () => clearInterval(intervalId)
}

export function applyFullscreenPolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.requireFullscreen) return null

  const onFsChange = () => {
    if (!document.fullscreenElement) {
      report({ type: "FULLSCREEN_EXIT", message: "Tam ekrandan çıxıldı", timestamp: new Date().toISOString(), severity: "high" })
    }
  }
  document.addEventListener("fullscreenchange", onFsChange)
  document.documentElement.requestFullscreen?.().catch(() => {
    /* fullscreen may be denied by the browser — expected in some environments */
  })
  return () => document.removeEventListener("fullscreenchange", onFsChange)
}

export function applyPrintBlockPolicy(s: ExamProctorConfig, report: LockdownReport): Cleanup | null {
  if (!s.blockPrintScreen) return null

  const style = document.createElement("style")
  style.id = "exam-print-block"
  style.textContent = `
    @media print { body { display: none !important; } }
    * { -webkit-user-select: none !important; user-select: none !important; }
  `
  document.head.appendChild(style)

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "PrintScreen") {
      e.preventDefault()
      report({ type: "PRINT_ATTEMPT", message: "Ekran görüntüsü cəhdi", timestamp: new Date().toISOString(), severity: "medium" })
    }
  }
  document.addEventListener("keydown", onKeyDown)

  return () => {
    document.getElementById("exam-print-block")?.remove()
    document.removeEventListener("keydown", onKeyDown)
  }
}
