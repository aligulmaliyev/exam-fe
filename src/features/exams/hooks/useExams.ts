import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { examService, type ExamListParams } from "@/features/exams/services/exam.service"
import type { ExamPayload } from "@/features/exams/types/exam.types"

export function useExams(params: ExamListParams) {
  return useQuery({
    queryKey: ["exams", params],
    queryFn: () => examService.getAll(params),
  })
}

export function useExam(id: string | undefined) {
  return useQuery({
    queryKey: ["exams", id],
    queryFn: () => examService.getById(id as string),
    enabled: !!id,
  })
}

export function useCreateExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ExamPayload) => examService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan yaradıldı")
    },
    onError: () => toast.error("İmtahan yaradıla bilmədi"),
  })
}

export function useUpdateExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ExamPayload }) => examService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan yeniləndi")
    },
    onError: () => toast.error("İmtahan yenilənə bilmədi"),
  })
}

export function useDeleteExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => examService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan silindi")
    },
    onError: () => toast.error("İmtahan silinə bilmədi"),
  })
}

export function usePublishExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => examService.publish(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan dərc edildi")
    },
    onError: () => toast.error("İmtahan dərc edilə bilmədi"),
  })
}

export function useCloseExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => examService.close(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan bağlandı")
    },
    onError: () => toast.error("İmtahan bağlana bilmədi"),
  })
}

export function useReopenExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => examService.reopen(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan yenidən aktiv edildi")
    },
    onError: () => toast.error("İmtahan aktiv edilə bilmədi"),
  })
}

export function useDuplicateExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => examService.duplicate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exams"] })
      toast.success("İmtahan kopyalandı")
    },
    onError: () => toast.error("İmtahan kopyalana bilmədi"),
  })
}
