/**
 * KidMind AI — Student Dashboard Page
 * Renders the home learning portal.
 * Features streak counters, XP level bars, dynamic exam countdowns, subject ring filters,
 * and quick-action chips. protected via RoleGuard.
 */

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Sparkles, Brain, Clock, ShieldCheck, Flame, BookOpen, Layers, Plus, Calendar, Compass } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";
import XPBar from "../../../components/gamification/XPBar";
import StreakCounter from "../../../components/gamification/StreakCounter";
import ProgressRing from "../../../components/dashboard/ProgressRing";
import AIRecommendation from "../../../components/dashboard/AIRecommendation";
import BadgeGrid from "../../../components/gamification/BadgeGrid";
import { useStudent } from "../../../lib/hooks/useStudent";
import { SUBJECTS } from "../../../components/layout/Sidebar";
import { useAuthStore } from "../../../store/authStore";

export default function StudentDashboard() {
  const { profile, checkDailyStreak, initializeProfile } = useStudent();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!profile && user?.role === "student") {
      initializeProfile("6", "CBSE", 11, user.name || "Explorer");
    } else {
      checkDailyStreak();
    }
  }, [profile, user, initializeProfile, checkDailyStreak]);

  // Seeding subject-specific completed counters
  const mockLessonsFinished = {
    Mathematics: 6,
    Science: 4,
    English: 8,
    "Social Studies": 3,
    Coding: 5,
    "General Knowledge": 2
  };

  const getSubjectProgress = (subjName: string) => {
    switch (subjName) {
      case "Mathematics":
        return 75;
      case "Science":
        return 60;
      case "English":
        return 85;
      case "Coding":
        return 90;
      case "Social Studies":
        return 45;
      default:
        return 30;
    }
  };

  const getSubjectColor = (subjName: string) => {
    switch (subjName) {
      case "Mathematics": return "#4FC3F7"; // sky blue
      case "Science": return "#66BB6A"; // green
      case "English": return "#AB47BC"; // purple
      case "Coding": return "#FF7043"; // orange
      case "Social Studies": return "#FFD54F"; // yellow
      default: return "#818CF8"; // indigo
    }
  };

  return (
    <RoleGuard allowedRoles={["student"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Welcome spotlight */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold font-display text-slate-800 dark:text-slate-200">
                Welcome Back, {user?.name || "Explorer"}! 🌟
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                You're on standard **Grade {profile?.grade || "6"}** • **{profile?.board || "CBSE"} Board** curriculum map.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-extrabold text-primary-purple bg-primary-purple/10 px-3.5 py-2 rounded-xl">
              <Sparkles size={14} className="animate-spin [animation-duration:8s]" />
              Learning Speed: {profile?.learningSpeed || "medium"} Mode
            </div>
          </div>

          {/* Core Metrics: XP & Streaks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <XPBar xp={profile?.xpPoints || 0} />
            </div>
            <div>
              <StreakCounter streakDays={profile?.streakDays || 1} />
            </div>
          </div>

          {/* AI suggestion recommendation */}
          <AIRecommendation profile={profile} />

          {/* Quick start actions buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link
              href="/student/chat"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:shadow-md hover:border-primary-purple/20 transition-all select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/20 text-primary-blue flex items-center justify-center text-xl shadow-inner">
                💡
              </div>
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Ask AI Tutor</span>
            </Link>

            <Link
              href="/student/quiz"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:shadow-md hover:border-primary-purple/20 transition-all select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/20 text-primary-purple flex items-center justify-center text-xl shadow-inner animate-pulse">
                🧠
              </div>
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Take CBSE Quiz</span>
            </Link>

            <Link
              href="/student/homework"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:shadow-md hover:border-primary-purple/20 transition-all select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 flex items-center justify-center text-xl shadow-inner">
                📸
              </div>
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Upload Homework</span>
            </Link>

            <Link
              href="/student/planner"
              className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:shadow-md hover:border-primary-purple/20 transition-all select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center text-xl shadow-inner">
                📅
              </div>
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">View Planner</span>
            </Link>
          </div>

          {/* Subject rings progress grid */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 px-1">
              <Layers size={18} className="text-slate-400" />
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                Subject Syllabus Progress
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {SUBJECTS.map((sub) => (
                <ProgressRing
                  key={sub.name}
                  subjectName={sub.name}
                  percentage={getSubjectProgress(sub.name)}
                  emoji={sub.emoji}
                  colorClass={getSubjectColor(sub.name)}
                  lessonsFinished={mockLessonsFinished[sub.name as keyof typeof mockLessonsFinished] || 0}
                />
              ))}
            </div>
          </div>

          {/* Badges and achievements cabinet */}
          <BadgeGrid earnedBadgeIds={profile?.badgesEarned || []} />
        </main>
      </div>
    </RoleGuard>
  );
}
