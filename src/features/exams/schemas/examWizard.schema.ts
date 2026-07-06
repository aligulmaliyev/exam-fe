import { z } from "zod"

export const proctorConfigSchema = z.object({
  template: z.enum(["none", "basic", "standard", "strict", "custom"]).default("none"),
  autoSubmitOnTimeout: z.boolean().default(true),
  warningEnabled: z.boolean().default(true),
  warningMinutes: z.number().min(1).max(60).default(5),
  detectTabSwitch: z.boolean().default(false),
  maxTabSwitchWarnings: z.number().min(1).max(10).default(3),
  tabSwitchAction: z.enum(["warn", "auto_submit", "block"]).default("warn"),
  blockCopyPaste: z.boolean().default(false),
  blockRightClick: z.boolean().default(false),
  blockKeyboardShortcuts: z.boolean().default(false),
  blockTextSelection: z.boolean().default(false),
  requireFullscreen: z.boolean().default(false),
  detectDevTools: z.boolean().default(false),
  blockPrintScreen: z.boolean().default(false),
  enableActivityLog: z.boolean().default(false),
  detectIdle: z.boolean().default(false),
  idleTimeoutMinutes: z.number().min(1).max(30).default(2),
  detectRapidAnswers: z.boolean().default(false),
  rapidAnswerMinSeconds: z.number().min(1).max(60).default(3),
  calculateIntegrityScore: z.boolean().default(false),
  showRulesBeforeExam: z.boolean().default(false),
  requireRulesAcceptance: z.boolean().default(false),
  customRulesText: z.string().optional(),
  allowCalculator: z.boolean().default(false),
  allowFormulaSheet: z.boolean().default(false),
  formulaSheetFileUrl: z.string().optional(),
  allowScratchpad: z.boolean().default(false),
  allowCustomUrl: z.boolean().default(false),
  customAllowedUrl: z.string().optional(),
})

export const examWizardSchema = z.object({
  title: z.string().min(3, "Başlıq ən az 3 simvol olmalıdır"),
  description: z.string().optional(),
  durationMinutes: z.number().min(5, "Müddət ən az 5 dəqiqə olmalıdır").max(300, "Müddət 300 dəqiqədən çox ola bilməz"),
  passMark: z.number().min(1).max(100),
  shuffleQuestions: z.boolean().default(true),
  shuffleOptions: z.boolean().default(true),
  showResultToParticipant: z.boolean().default(false),
  questionIds: z.array(z.string()).min(1, "Ən azı bir sual seçilməlidir"),
  proctorConfig: proctorConfigSchema,
})

export type ExamWizardValues = z.infer<typeof examWizardSchema>
export type ProctorConfigValues = z.infer<typeof proctorConfigSchema>
