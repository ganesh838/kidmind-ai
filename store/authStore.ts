/**
 * KidMind AI — Zustand Authentication Store
 * Manages active user states, logins, signups, and local fallback registers.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isFirebaseMock } from "../lib/firebase";

export type UserRole = "student" | "parent" | "teacher" | "admin";

export interface UserSession {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
  photoURL?: string;
}

interface AuthStore {
  user: UserSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (email: string, role: UserRole, name?: string) => Promise<UserSession>;
  signup: (email: string, role: UserRole, name: string) => Promise<UserSession>;
  logout: () => void;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, role, name) => {
        set({ isLoading: true, error: null });
        try {
          // Simulate simple network delay
          await new Promise((resolve) => setTimeout(resolve, 800));

          const userSession: UserSession = {
            uid: `uid_${Math.random().toString(36).substr(2, 9)}`,
            email,
            name: name || email.split("@")[0].toUpperCase(),
            role,
            createdAt: new Date().toISOString()
          };

          set({ user: userSession, isAuthenticated: true, isLoading: false });
          return userSession;
        } catch (err: any) {
          set({ error: err.message, isLoading: false });
          throw err;
        }
      },

      signup: async (email, role, name) => {
        set({ isLoading: true, error: null });
        try {
          await new Promise((resolve) => setTimeout(resolve, 800));

          const userSession: UserSession = {
            uid: `uid_${Math.random().toString(36).substr(2, 9)}`,
            email,
            name,
            role,
            createdAt: new Date().toISOString()
          };

          set({ user: userSession, isAuthenticated: true, isLoading: false });
          return userSession;
        } catch (err: any) {
          set({ error: err.message, isLoading: false });
          throw err;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
      },

      setError: (error) => set({ error })
    }),
    {
      name: "kidmind-auth-session"
    }
  )
);
