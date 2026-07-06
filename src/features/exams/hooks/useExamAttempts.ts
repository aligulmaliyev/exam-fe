import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { attemptAdminService } from "@/features/exams/services/attemptAdmin.service"

export function useExamAttempts(examId: string | undefined) {
  return useQuery({
    queryKey: ["exam-attempts", examId],
    queryFn: () => attemptAdminService.getByExam(examId as string),
    enabled: !!examId,
  })
}

export function useAttemptDetail(examId: string | undefined, attemptId: string | undefined) {
  return useQuery({
    queryKey: ["exam-attempts", examId, attemptId],
    queryFn: () => attemptAdminService.getDetail(examId as string, attemptId as string),
    enabled: !!examId && !!attemptId,
  })
}

export function useProctorReport(examId: string | undefined, attemptId: string | undefined) {
  return useQuery({
    queryKey: ["exam-attempts", examId, attemptId, "proctor-report"],
    queryFn: () => attemptAdminService.getProctorReport(examId as string, attemptId as string),
    enabled: !!examId && !!attemptId,
  })
}

export function useGradeAnswer(examId: string | undefined) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ attemptId, examQuestionId, earnedPoints }: { attemptId: string; examQuestionId: string; earnedPoints: number }) =>
      attemptAdminService.gradeAnswer(examId as string, attemptId, examQuestionId, earnedPoints),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exam-attempts", examId] })
      toast.success("Bal yadda saxlanıldı")
    },
    onError: () => toast.error("Bal yadda saxlanıla bilmədi"),
  })
}
