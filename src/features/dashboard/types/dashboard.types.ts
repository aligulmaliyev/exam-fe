export interface GradeStat {
  grade: string
  attemptCount: number
  averagePercentage: number
  passRate: number
}

export interface DashboardStats {
  questionCount: number
  totalExams: number
  draftExams: number
  publishedExams: number
  closedExams: number
  totalAttempts: number
  submittedAttempts: number
  overallAveragePercentage: number
  overallPassRate: number
  gradeStats: GradeStat[]
}
