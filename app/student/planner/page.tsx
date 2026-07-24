/**
 * KidMind AI — Study Planner Page
 * Coordinates calendar widgets and scheduler rules.
 */

"use client";

import React from "react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";
import WeeklyCalendar from "../../../components/planner/WeeklyCalendar";

export default function PlannerPage() {
  return (
    <RoleGuard allowedRoles={["student"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />
        
        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6">
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center text-2xl shadow-inner shrink-0 select-none">
              📅
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                Weekly Study Planner
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Track your homework deadlines, set learning goals, and optimize your schedule with our **AI Timetable scheduler**!
              </p>
            </div>
          </div>

          <WeeklyCalendar />
        </main>
      </div>
    </RoleGuard>
  );
}
