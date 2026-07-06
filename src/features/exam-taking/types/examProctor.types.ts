export type ProctorTemplate = "none" | "basic" | "standard" | "strict" | "custom"

export interface ExamProctorConfig {
  template: ProctorTemplate

  autoSubmitOnTimeout: boolean
  warningEnabled: boolean
  warningMinutes: number

  detectTabSwitch: boolean
  maxTabSwitchWarnings: number
  tabSwitchAction: "warn" | "auto_submit" | "block"
  blockCopyPaste: boolean
  blockRightClick: boolean
  blockKeyboardShortcuts: boolean
  blockTextSelection: boolean
  requireFullscreen: boolean
  detectDevTools: boolean
  blockPrintScreen: boolean

  enableActivityLog: boolean
  detectIdle: boolean
  idleTimeoutMinutes: number
  detectRapidAnswers: boolean
  rapidAnswerMinSeconds: number
  calculateIntegrityScore: boolean

  showRulesBeforeExam: boolean
  requireRulesAcceptance: boolean
  customRulesText?: string

  allowCalculator: boolean
  allowFormulaSheet: boolean
  formulaSheetFileUrl?: string
  allowScratchpad: boolean
  allowCustomUrl: boolean
  customAllowedUrl?: string
}

export const PROCTOR_TEMPLATES: Record<ProctorTemplate, ExamProctorConfig> = {
  none: {
    template: "none",
    autoSubmitOnTimeout: false, warningEnabled: false, warningMinutes: 5,
    detectTabSwitch: false, maxTabSwitchWarnings: 3, tabSwitchAction: "warn",
    blockCopyPaste: false, blockRightClick: false, blockKeyboardShortcuts: false,
    blockTextSelection: false, requireFullscreen: false, detectDevTools: false, blockPrintScreen: false,
    enableActivityLog: false, detectIdle: false, idleTimeoutMinutes: 2,
    detectRapidAnswers: false, rapidAnswerMinSeconds: 3, calculateIntegrityScore: false,
    showRulesBeforeExam: false, requireRulesAcceptance: false,
    allowCalculator: false, allowFormulaSheet: false, allowScratchpad: false, allowCustomUrl: false,
  },
  basic: {
    template: "basic",
    autoSubmitOnTimeout: true, warningEnabled: true, warningMinutes: 5,
    detectTabSwitch: false, maxTabSwitchWarnings: 3, tabSwitchAction: "warn",
    blockCopyPaste: false, blockRightClick: false, blockKeyboardShortcuts: false,
    blockTextSelection: false, requireFullscreen: false, detectDevTools: false, blockPrintScreen: false,
    enableActivityLog: false, detectIdle: false, idleTimeoutMinutes: 2,
    detectRapidAnswers: false, rapidAnswerMinSeconds: 3, calculateIntegrityScore: false,
    showRulesBeforeExam: true, requireRulesAcceptance: false,
    allowCalculator: false, allowFormulaSheet: false, allowScratchpad: false, allowCustomUrl: false,
  },
  standard: {
    template: "standard",
    autoSubmitOnTimeout: true, warningEnabled: true, warningMinutes: 5,
    detectTabSwitch: true, maxTabSwitchWarnings: 3, tabSwitchAction: "auto_submit",
    blockCopyPaste: true, blockRightClick: true, blockKeyboardShortcuts: true,
    blockTextSelection: true, requireFullscreen: false, detectDevTools: false, blockPrintScreen: false,
    enableActivityLog: true, detectIdle: true, idleTimeoutMinutes: 2,
    detectRapidAnswers: false, rapidAnswerMinSeconds: 3, calculateIntegrityScore: true,
    showRulesBeforeExam: true, requireRulesAcceptance: true,
    allowCalculator: false, allowFormulaSheet: false, allowScratchpad: false, allowCustomUrl: false,
  },
  strict: {
    template: "strict",
    autoSubmitOnTimeout: true, warningEnabled: true, warningMinutes: 5,
    detectTabSwitch: true, maxTabSwitchWarnings: 2, tabSwitchAction: "auto_submit",
    blockCopyPaste: true, blockRightClick: true, blockKeyboardShortcuts: true,
    blockTextSelection: true, requireFullscreen: true, detectDevTools: true, blockPrintScreen: true,
    enableActivityLog: true, detectIdle: true, idleTimeoutMinutes: 1,
    detectRapidAnswers: true, rapidAnswerMinSeconds: 3, calculateIntegrityScore: true,
    showRulesBeforeExam: true, requireRulesAcceptance: true,
    allowCalculator: false, allowFormulaSheet: false, allowScratchpad: false, allowCustomUrl: false,
  },
  custom: {
    template: "custom",
    autoSubmitOnTimeout: false, warningEnabled: false, warningMinutes: 5,
    detectTabSwitch: false, maxTabSwitchWarnings: 3, tabSwitchAction: "warn",
    blockCopyPaste: false, blockRightClick: false, blockKeyboardShortcuts: false,
    blockTextSelection: false, requireFullscreen: false, detectDevTools: false, blockPrintScreen: false,
    enableActivityLog: false, detectIdle: false, idleTimeoutMinutes: 2,
    detectRapidAnswers: false, rapidAnswerMinSeconds: 3, calculateIntegrityScore: false,
    showRulesBeforeExam: false, requireRulesAcceptance: false,
    allowCalculator: false, allowFormulaSheet: false, allowScratchpad: false, allowCustomUrl: false,
  },
}

export function generateRulesText(config: ExamProctorConfig): string[] {
  const rules: string[] = []
  if (config.autoSubmitOnTimeout) rules.push("Vaxt bitdikdə imtahan avtomatik təhvil veriləcək")
  if (config.detectTabSwitch) rules.push(`Başqa tab-a keçid izlənilir (maks. ${config.maxTabSwitchWarnings} dəfə)`)
  if (config.detectTabSwitch && config.tabSwitchAction === "auto_submit") rules.push("Limit aşıldıqda imtahan avtomatik təhvil veriləcək")
  if (config.blockCopyPaste) rules.push("Kopyalama/yapışdırma bloklanıb")
  if (config.blockRightClick) rules.push("Sağ klik bloklanıb")
  if (config.blockKeyboardShortcuts) rules.push("Klaviatura qısayolları bloklanıb")
  if (config.blockTextSelection) rules.push("Mətn seçimi bloklanıb")
  if (config.requireFullscreen) rules.push("Tam ekran rejimi tələb olunur")
  if (config.detectDevTools) rules.push("Developer Tools aşkarlanır")
  if (config.blockPrintScreen) rules.push("Ekran görüntüsü bloklanıb")
  if (config.detectIdle) rules.push(`${config.idleTimeoutMinutes} dəqiqə fəaliyyətsizlik aşkarlanır`)
  if (config.detectRapidAnswers) rules.push("Çox sürətli cavablandırma aşkarlanır")
  if (config.calculateIntegrityScore) rules.push("Etibarlılıq balı hesablanır")
  if (config.enableActivityLog) rules.push("Fəaliyyət qeydə alınır")
  if (config.allowCalculator) rules.push("Kalkulyatordan istifadə icazəlidir")
  if (config.allowFormulaSheet) rules.push("Düstur vərəqindən istifadə icazəlidir")
  if (config.allowScratchpad) rules.push("Qaralama vərəqindən istifadə icazəlidir")
  if (config.allowCustomUrl && config.customAllowedUrl) rules.push(`${config.customAllowedUrl} ünvanına giriş icazəlidir`)
  if (config.customRulesText) rules.push(config.customRulesText)
  return rules
}

export type ProctorEventType =
  | "EXAM_STARTED"
  | "EXAM_SUBMITTED"
  | "QUESTION_VIEWED"
  | "ANSWER_CHANGED"
  | "TAB_SWITCH"
  | "WINDOW_BLUR"
  | "COPY_ATTEMPT"
  | "PASTE_ATTEMPT"
  | "CUT_ATTEMPT"
  | "RIGHT_CLICK"
  | "KEYBOARD_SHORTCUT"
  | "DEVTOOLS_OPEN"
  | "FULLSCREEN_EXIT"
  | "PRINT_ATTEMPT"
  | "QUESTION_FLAGGED"
  | "TIME_WARNING"
  | "IDLE_DETECTED"
  | "RAPID_ANSWERS"

export interface ProctorEvent {
  id?: string
  type: ProctorEventType
  timestamp: string
  severity: "low" | "medium" | "high" | "critical"
  message?: string
  detail?: string
  metadata?: Record<string, unknown>
}
