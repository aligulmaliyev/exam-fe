import { create } from "zustand"
import { persist } from "zustand/middleware"

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  adminEmail: string | null
  setSession: (session: { accessToken: string; refreshToken: string; email: string }) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      adminEmail: null,
      setSession: ({ accessToken, refreshToken, email }) =>
        set({ accessToken, refreshToken, adminEmail: email }),
      clearSession: () => set({ accessToken: null, refreshToken: null, adminEmail: null }),
    }),
    { name: "exam-admin-auth" },
  ),
)

export function getAccessToken() {
  return useAuthStore.getState().accessToken
}

export function getRefreshToken() {
  return useAuthStore.getState().refreshToken
}
