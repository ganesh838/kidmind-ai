/**
 * KidMind AI — Signup Portal
 * Multi-step signup form. Collects names, emails, roles, and seeds profile parameters
 * (CBSE grade, board, learning speed, weak subjects checklists).
 */

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, Lock, UserPlus, Sparkles, ChevronRight, ArrowLeft } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import { useAuthStore, UserRole } from "../../../store/authStore";
import { useStudentStore } from "../../../store/studentStore";

export default function SignupPage() {
  const router = useRouter();
  const { signup, isLoading, error, setError } = useAuthStore();
  const initializeProfile = useStudentStore((state) => state.initializeProfile);
  
  // Step 1 basic info
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");

  // Step 2 Student specific focus
  const [grade, setGrade] = useState("6");
  const [board, setBoard] = useState("CBSE");
  const [age, setAge] = useState(11);
  const [learningSpeed, setLearningSpeed] = useState<"slow" | "medium" | "fast">("medium");

  const handleNextStep = () => {
    setError(null);
    if (!name || !email || !password) {
      setError("Please fill out all details to create an account!");
      return;
    }
    
    if (role === "student") {
      setStep(2);
    } else {
      handleFinalSignup();
    }
  };

  const handleFinalSignup = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    try {
      const userSession = await signup(email, role, name);

      if (userSession.role === "student") {
        // Initialize their persistent student profile
        initializeProfile(grade, board, age, name);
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

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 select-text">
        <div className="w-full max-w-md bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
          
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-extrabold font-display bg-gradient-to-r from-primary-purple to-primary-blue bg-clip-text text-transparent">
              Create Account 🚀
            </h1>
            <p className="text-xs font-semibold text-slate-400">
              {step === 1 ? "Start your customized educational map free today." : "Tell us a bit about your school study preferences."}
            </p>
          </div>

          {step === 1 ? (
            <div className="space-y-4">
              {/* Role select */}
              <div className="flex flex-col gap-1.5 select-none">
                <label className="text-[10px] font-bold text-slate-400 uppercase">
                  Select Your Account Type
                </label>
                <div className="grid grid-cols-4 gap-1.5 bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-1 rounded-xl">
                  {(["student", "parent", "teacher", "admin"] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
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

              {/* Name input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Full Name</label>
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-[var(--card-border)] rounded-xl px-3 py-2.5">
                  <span className="text-sm shrink-0">🧒</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    className="bg-transparent border-none outline-none text-xs text-slate-700 dark:text-slate-300 w-full select-text"
                    id="signup-name"
                  />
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
                    placeholder="rahul@email.com"
                    className="bg-transparent border-none outline-none text-xs text-slate-700 dark:text-slate-300 w-full select-text"
                    id="signup-email"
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
                    placeholder="Min 6 characters"
                    className="bg-transparent border-none outline-none text-xs text-slate-700 dark:text-slate-300 w-full select-text"
                    id="signup-password"
                  />
                </div>
              </div>

              {error && (
                <span className="block text-[10px] font-bold text-rose-500 text-center">
                  {error}
                </span>
              )}

              {/* Next button */}
              <button
                onClick={handleNextStep}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all"
                id="signup-next-btn"
              >
                {role === "student" ? "Next Step: Curriculum" : "Complete Sign Up"}
                <ChevronRight size={14} />
              </button>
            </div>
          ) : (
            // Step 2: Student Curriculum Configuration
            <form onSubmit={handleFinalSignup} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {/* Grade selection */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">School Grade</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none"
                  >
                    {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                      <option key={g} value={g.toString()}>
                        Grade {g}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Age selection */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Student Age</label>
                  <input
                    type="number"
                    required
                    min={6}
                    max={18}
                    value={age}
                    onChange={(e) => setAge(parseInt(e.target.value) || 11)}
                    className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none select-text"
                  />
                </div>
              </div>

              {/* Board selection */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Curriculum Board</label>
                <select
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                  className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none"
                >
                  <option value="CBSE">CBSE (Central Board)</option>
                  <option value="ICSE">ICSE / ISC</option>
                  <option value="IB">IB (International Baccalaureate)</option>
                  <option value="IGCSE">IGCSE</option>
                  <option value="State Board">State Board (India)</option>
                </select>
              </div>

              {/* Learning Speed selection */}
              <div className="flex flex-col gap-1.5 select-none">
                <label className="text-[10px] font-bold text-slate-400 uppercase">
                  Learning Speed Preference
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-1 rounded-xl">
                  {(["slow", "medium", "fast"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setLearningSpeed(s)}
                      className={`py-1.5 rounded-lg text-[10px] font-extrabold capitalize transition-colors ${
                        learningSpeed === s
                          ? "bg-primary-purple text-white shadow-sm"
                          : "text-slate-500 hover:text-primary-purple"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <span className="block text-[10px] font-bold text-rose-500 text-center">
                  {error}
                </span>
              )}

              {/* Step 2 Actions */}
              <div className="flex items-center gap-2 border-t border-[var(--card-border)] pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center justify-center gap-1 px-4 py-3 border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-extrabold w-1/3 transition-colors"
                >
                  <ArrowLeft size={14} />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all"
                  id="signup-final-btn"
                >
                  <UserPlus size={14} />
                  {isLoading ? "Creating Profile..." : "Start KidMind AI Classroom"}
                </button>
              </div>
            </form>
          )}

          <footer className="text-center text-[10px] font-semibold text-slate-400 pt-2 select-none">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary-purple font-extrabold hover:underline">
              Log in here
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
