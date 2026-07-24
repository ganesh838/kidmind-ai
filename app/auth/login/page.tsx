/**
 * KidMind AI — Login Portal
 * Displays a sign-in card. Integrates email inputs, Google OAuth simulation,
 * and role-based redirects.
 */

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, Lock, LogIn, Sparkles } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import { useAuthStore, UserRole } from "../../../store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, setError } = useAuthStore();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    try {
      const userSession = await login(email, role);
      // Route user based on their active role
      if (userSession.role === "student") {
        router.push("/student/dashboard");
      } else if (userSession.role === "parent") {
        router.push("/parent/dashboard");
      } else if (userSession.role === "teacher") {
        router.push("/teacher/dashboard");
      } else if (userSession.role === "admin") {
        router.push("/admin/dashboard");
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const userSession = await login(`${role}@gmail.com`, role, `Google_${role.toUpperCase()}`);
      if (userSession.role === "student") {
        router.push("/student/dashboard");
      } else if (userSession.role === "parent") {
        router.push("/parent/dashboard");
      } else if (userSession.role === "teacher") {
        router.push("/teacher/dashboard");
      } else if (userSession.role === "admin") {
        router.push("/admin/dashboard");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 select-text">
        <div className="w-full max-w-md bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
          
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-extrabold font-display bg-gradient-to-r from-primary-purple to-primary-blue bg-clip-text text-transparent">
              Welcome Back! 🎒
            </h1>
            <p className="text-xs font-semibold text-slate-400">
              Log in to continue your KidMind learning path.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role select */}
            <div className="flex flex-col gap-1.5 select-none">
              <label className="text-[10px] font-bold text-slate-400 uppercase">
                Identify Your Role
              </label>
              <div className="grid grid-cols-4 gap-1.5 bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-1 rounded-xl">
                {(["student", "parent", "teacher", "admin"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      setError(null);
                    }}
                    className={`py-1.5 rounded-lg text-[10px] font-extrabold capitalize transition-colors ${
                      role === r
                        ? "bg-primary-purple text-white shadow-sm"
                        : "text-slate-500 hover:text-primary-purple"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Email input */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Email Address</label>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-[var(--card-border)] rounded-xl px-3 py-2.5">
                <Mail size={16} className="text-slate-400 shrink-0" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="bg-transparent border-none outline-none text-xs text-slate-700 dark:text-slate-300 w-full select-text"
                  id="login-email"
                />
              </div>
            </div>

            {/* Password input */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Password</label>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-[var(--card-border)] rounded-xl px-3 py-2.5">
                <Lock size={16} className="text-slate-400 shrink-0" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-transparent border-none outline-none text-xs text-slate-700 dark:text-slate-300 w-full select-text"
                  id="login-password"
                />
              </div>
            </div>

            {error && (
              <span className="block text-[10px] font-bold text-rose-500 text-center">
                {error}
              </span>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all ${
                isLoading ? "opacity-60 pointer-events-none" : ""
              }`}
              id="login-submit-btn"
            >
              <LogIn size={14} />
              {isLoading ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>

          {/* Google OAuth divider */}
          <div className="relative flex py-1 items-center select-none">
            <div className="flex-grow border-t border-[var(--card-border)]"></div>
            <span className="flex-shrink mx-3 text-[10px] font-bold text-slate-400 uppercase">Or continue with</span>
            <div className="flex-grow border-t border-[var(--card-border)]"></div>
          </div>

          {/* Google login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-2 py-3 border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-300 transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-.1.3-1.12 3.12v2.6h1.8a11.97 11.97 0 0 0 3.86-9.57z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-3.86-3a7.48 7.48 0 0 1-10.7-3.95H1.36v3.1A11.98 11.98 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.4 14.14a7.17 7.17 0 0 1 0-4.28V6.76H1.36a11.98 11.98 0 0 0 0 10.48l4.04-3.1z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.93 11.93 0 0 0 12 0a11.98 11.98 0 0 0-10.64 6.76l4.04 3.1A7.47 7.47 0 0 1 12 4.75z"
              />
            </svg>
            Google OAuth Sign In
          </button>

          <footer className="text-center text-[10px] font-semibold text-slate-400 pt-2 select-none">
            Don't have an account?{" "}
            <Link href="/auth/signup" className="text-primary-purple font-extrabold hover:underline">
              Create an account free
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
