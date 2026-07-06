export interface AttemptSummary {
  id: string
  participantFirstName: string
  participantLastName: string
  participantPhone: string
  participantGrade: string
  status: string
  score: number | null
  maxScore: number | null
  percentage: number | null
  passed: boolean | null
  startedAt: string
  submittedAt: string | null
  integrityScore: number | null
  tabSwitchCount: number | null
  pendingManualGrading: number | null
}

export interface AttemptQuestionReview {
  examQuestionId: string
  type: string
  text: string
  points: number
  earnedPoints: number | null
  autoGraded: boolean
  manuallyGraded: boolean
  studentAnswer: Record<string, unknown> | null
  correctAnswer: Record<string, unknown> | null
  options: { id: string; text: string }[] | null
}

export interface AttemptDetail extends AttemptSummary {
  questions: AttemptQuestionReview[]
}

export interface ProctorEventItem {
  type: string
  severity: string
  message: string | null
  metadata: Record<string, unknown> | null
  occurredAt: string
}

export interface ProctorReport {
  integrityScore: number | null
  tabSwitchCount: number | null
  copyAttemptCount: number
  flagCount: number
  suspiciousBehaviors: string[]
  events: ProctorEventItem[]
}
