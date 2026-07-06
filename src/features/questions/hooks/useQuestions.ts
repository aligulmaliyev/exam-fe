import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { questionService, type QuestionListParams } from "@/features/questions/services/question.service"
import type { QuestionPayload } from "@/features/questions/types/question.types"

export function useQuestions(params: QuestionListParams) {
  return useQuery({
    queryKey: ["questions", params],
    queryFn: () => questionService.getAll(params),
  })
}

export function useQuestion(id: string | undefined) {
  return useQuery({
    queryKey: ["questions", id],
    queryFn: () => questionService.getById(id as string),
    enabled: !!id,
  })
}

export function useCreateQuestion() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: QuestionPayload) => questionService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] })
      toast.success("Sual yaradıldı")
    },
    onError: () => toast.error("Sual yaradıla bilmədi"),
  })
}

export function useUpdateQuestion() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: QuestionPayload }) => questionService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] })
      toast.success("Sual yeniləndi")
    },
    onError: () => toast.error("Sual yenilənə bilmədi"),
  })
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => questionService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] })
      toast.success("Sual silindi")
    },
    onError: () => toast.error("Sual silinə bilmədi"),
  })
}
