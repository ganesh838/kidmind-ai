/**
 * KidMind AI — Layout Navbar
 * Highly polished, colorful navigation featuring responsive side drawers, daily streaks (with breathing fire),
 * current student level badge, and a dark mode switch.
 */

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Flame, Trophy, Moon, Sun, Menu, X, User, LogOut, Settings, LayoutDashboard } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useStudent } from "../../lib/hooks/useStudent";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { profile, checkDailyStreak } = useStudent();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Run streak validation automatically on mount
  useEffect(() => {
    if (user?.role === "student") {
      checkDailyStreak();
    }
  }, [user, checkDailyStreak]);

  // Read theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && isSystemDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const dashboardLink = user
    ? user.role === "student"
      ? "/student/dashboard"
      : user.role === "parent"
      ? "/parent/dashboard"
      : user.role === "teacher"
      ? "/teacher/dashboard"
      : "/admin/dashboard"
    : "/";

  return (
    <nav className="sticky top-0 z-50 bg-[var(--card-bg)] border-b border-[var(--card-border)] px-4 py-3 sm:px-6 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Playful logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-primary-blue to-primary-purple p-2 rounded-xl text-white shadow-md">
            <span className="text-xl font-bold font-display">KM</span>
          </div>
          <span className="text-2xl font-bold font-display bg-gradient-to-r from-primary-purple to-primary-blue bg-clip-text text-transparent">
            KidMind AI
          </span>
        </Link>

        {/* Desktop links */}
        {user && (
          <div className="hidden md:flex items-center gap-6">
            <Link
              href={dashboardLink}
              className={`flex items-center gap-1 text-sm font-semibold transition-colors ${
                pathname.includes("/dashboard") ? "text-primary-purple" : "text-slate-600 dark:text-slate-300 hover:text-primary-purple"
              }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            {user.role === "student" && (
              <>
                <Link
                  href="/student/chat"
                  className={`text-sm font-semibold transition-colors ${
                    pathname === "/student/chat" ? "text-primary-purple" : "text-slate-600 dark:text-slate-300 hover:text-primary-purple"
                  }`}
                >
                  AI Chat
                </Link>
                <Link
                  href="/student/homework"
                  className={`text-sm font-semibold transition-colors ${
                    pathname === "/student/homework" ? "text-primary-purple" : "text-slate-600 dark:text-slate-300 hover:text-primary-purple"
                  }`}
                >
                  Homework
                </Link>
                <Link
                  href="/student/quiz"
                  className={`text-sm font-semibold transition-colors ${
                    pathname === "/student/quiz" ? "text-primary-purple" : "text-slate-600 dark:text-slate-300 hover:text-primary-purple"
                  }`}
                >
                  Quizzes
                </Link>
                <Link
                  href="/student/planner"
                  className={`text-sm font-semibold transition-colors ${
                    pathname === "/student/planner" ? "text-primary-purple" : "text-slate-600 dark:text-slate-300 hover:text-primary-purple"
                  }`}
                >
                  Planner
                </Link>
              </>
            )}
          </div>
        )}

        {/* User stats + Settings */}
        <div className="flex items-center gap-3">
          
          {/* Gamification chips for students */}
          {user?.role === "student" && profile && (
            <div className="flex items-center gap-2 mr-2">
              {/* Streak */}
              <div
                title="Learning Streak! Keep it active!"
                className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 text-orange-600 dark:text-orange-400 px-3 py-1.5 rounded-full border border-orange-200 dark:border-orange-900/40 text-sm font-extrabold animate-streak-fire"
              >
                <Flame size={16} fill="currentColor" />
                <span>{profile.streakDays}</span>
              </div>
              
              {/* XP and Level */}
              <div
                title={`${profile.xpPoints} XP accumulated`}
                className="hidden sm:flex items-center gap-1.5 bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 px-3 py-1.5 rounded-full border border-sky-200 dark:border-sky-900/40 text-sm font-extrabold"
              >
                <Trophy size={16} fill="currentColor" />
                <span>Lvl {profile.level}</span>
              </div>
            </div>
          )}

          {/* Theme toggler */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle visual theme"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary-purple/10 hover:text-primary-purple transition-colors"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* User Options Dropdown */}
          {user ? (
            <div className="relative group">
              <button
                aria-label="User profile settings"
                className="flex items-center gap-2 p-1.5 rounded-xl border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-primary-purple/20 text-primary-purple flex items-center justify-center font-bold">
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
                <span className="hidden sm:inline text-xs font-bold text-slate-700 dark:text-slate-300">
                  {user.name}
                </span>
              </button>
              
              <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 flex flex-col p-2">
                <div className="px-3 py-2 border-b border-[var(--card-border)] mb-1">
                  <span className="block text-xs font-bold text-slate-400 uppercase">Role</span>
                  <span className="block text-sm font-extrabold text-primary-purple capitalize">{user.role}</span>
                </div>
                <Link
                  href="/settings"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary-purple/10 hover:text-primary-purple rounded-lg font-semibold transition-colors"
                >
                  <Settings size={16} />
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg font-semibold transition-colors w-full text-left"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="bg-gradient-to-r from-primary-purple to-primary-blue text-white px-5 py-2 rounded-xl text-sm font-extrabold hover:shadow-md hover:brightness-105 transition-all"
            >
              Log In
            </Link>
          )}

          {/* Mobile menu button */}
          {user && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 md:hidden rounded-xl text-slate-600 dark:text-slate-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && user && (
        <div className="md:hidden mt-3 p-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl flex flex-col gap-3 shadow-inner">
          <Link
            href={dashboardLink}
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-purple"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          {user.role === "student" && (
            <>
              <Link
                href="/student/chat"
                onClick={() => setIsOpen(false)}
                className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-purple"
              >
                AI Chat
              </Link>
              <Link
                href="/student/homework"
                onClick={() => setIsOpen(false)}
                className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-purple"
              >
                Homework Helper
              </Link>
              <Link
                href="/student/quiz"
                onClick={() => setIsOpen(false)}
                className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-purple"
              >
                Quizzes Engine
              </Link>
              <Link
                href="/student/planner"
                onClick={() => setIsOpen(false)}
                className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-primary-purple"
              >
                Study Planner
              </Link>
            </>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 py-2 text-sm font-semibold text-rose-600 border-t border-[var(--card-border)] mt-2"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
