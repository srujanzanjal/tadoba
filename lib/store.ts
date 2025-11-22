import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { UserProfile } from "./types"

interface AuthState {
  user: UserProfile | null
  setUser: (user: UserProfile | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: "coexist-auth",
    },
  ),
)

interface LanguageState {
  language: "en" | "mr"
  setLanguage: (language: "en" | "mr") => void
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "en",
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "coexist-language",
    },
  ),
)
