import { useMutation } from "@tanstack/react-query"
import { authService } from "@/features/auth/services/auth.service"
import { useAuthStore } from "@/stores/authStore"

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession)
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      setSession({ accessToken: data.accessToken, refreshToken: data.refreshToken, email: data.email })
    },
  })
}
