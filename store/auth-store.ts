import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/lib/types";

type AuthState = {
 token: string | null;
 user: User | null;
 hydrated: boolean;
 setSession: (token: string, user: User) => void;
 setUser: (user: User) => void;
 logout: () => void;
 setHydrated: () => void;   
}

export const useAuthStore = create<AuthState>()(
    persist(
     (set) => ({
       token: null,
       user: null,
       hydrated: false,
       setSession: (token, user) => set({ token, user }),
       setUser: (user) => set((s) => (s.token ? { user } : s)),
       logout: () => set({ token: null, user: null }),
       setHydrated: () => set({ hydrated: true }),
     }),
     {
      name: "lumen-auth",
      partialize: (s) => ({ token: s.token, user: s.user }),
      skipHydration: true, // rehydrated in <Provider> to aviod SSR mismatches 
      onRehydrateStorage: () => (state) => state?.setHydrated(),
     },
    ),
);