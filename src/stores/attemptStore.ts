import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { StartAttemptResponse } from "@/features/exam-taking/types/attempt.types"

interface AttemptState {
  attemptId: string | null
  attemptToken: string | null
  publicToken: string | null
  expiresAt: string | null
  /** Cached so a page refresh mid-exam doesn't lose the question list — there is
   *  no re-fetch endpoint by design (the session is minted once at start-attempt). */
  session: StartAttemptResponse | null
  setAttempt: (attempt: { attemptId: string; attemptToken: string; publicToken: string; expiresAt: string; session: StartAttemptResponse }) => void
  clearAttempt: () => void
}

export const useAttemptStore = create<AttemptState>()(
  persist(
    (set) => ({
      attemptId: null,
      attemptToken: null,
      publicToken: null,
      expiresAt: null,
      session: null,
      setAttempt: (attempt) => set(attempt),
      clearAttempt: () => set({ attemptId: null, attemptToken: null, publicToken: null, expiresAt: null, session: null }),
    }),
    {
      name: "exam-attempt-session",
      storage: {
        getItem: (name) => {
          const value = sessionStorage.getItem(name)
          return value ? JSON.parse(value) : null
        },
        setItem: (name, value) => sessionStorage.setItem(name, JSON.stringify(value)),
        removeItem: (name) => sessionStorage.removeItem(name),
      },
    },
  ),
)

export function getAttemptToken() {
  return useAttemptStore.getState().attemptToken
}
