/**
 * KidMind AI — Student Progress & Analytics Page
 * Displays progress records, dynamic metrics, and unlocked badges cabinets.
 */

"use client";

import React from "react";
import { BarChart3, Star, Trophy, Calendar, Award, Zap, ShieldCheck } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";
import BadgeGrid from "../../../components/gamification/BadgeGrid";
import { useStudent } from "../../../lib/hooks/useStudent";
import { getLevelInfo } from "../../../lib/gamification/xpEngine";
import { SUBJECTS } from "../../../components/layout/Sidebar";

export default function ProgressPage() {
  const { profile } = useStudent();
  const levelInfo = getLevelInfo(profile?.xpPoints || 0);

  const getSubjectIcon = (subjName: string) => {
    const matched = SUBJECTS.find(s => s.name === subjName);
    return matched ? matched.emoji : "📚";
  };

  return (
    <RoleGuard allowedRoles={["student"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-sky-50 dark:bg-sky-950/20 text-primary-blue flex items-center justify-center text-2xl shadow-inner shrink-0 select-none">
              📊
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                Personal Progress & Achievements
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Track your active study history, quiz statistics, daily milestones, and unlockable reward cabinets!
              </p>
            </div>
          </div>

          {/* Gamified counters row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* XP */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Zap size={24} className="text-orange-500 animate-pulse" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">XP Accumulated</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                {profile?.xpPoints || 0} XP
              </span>
            </div>

            {/* Level */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Award size={24} className="text-primary-purple" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">Active Level</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                {levelInfo.level} ({levelInfo.title})
              </span>
            </div>

            {/* Streak */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <span className="text-2xl select-none animate-streak-fire">🔥</span>
              <span className="block text-[9px] font-bold text-slate-400 uppercase">Active Streak</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                {profile?.streakDays || 1} Days
              </span>
            </div>

            {/* Quizzes Taken */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Trophy size={24} className="text-amber-500" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">Quizzes Completed</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                {profile?.milestones.totalQuizzesTaken || 0} Quizzes
              </span>
            </div>
          </div>

          {/* Detailed stats grids */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Subject milestones checklist */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <BarChart3 size={16} className="text-primary-blue" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Topic Accomplishments Checklist
                </h3>
              </header>

              <div className="space-y-3 font-sans">
                {/* Math Solved */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">📐 Mathematics Problems Solved</span>
                  <span className="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                    {profile?.milestones.mathProblemsSolved || 0} Problems
                  </span>
                </div>

                {/* Science Completed */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">🔬 Science Chapters Finished</span>
                  <span className="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                    {profile?.milestones.scienceSessionsDone || 0} Chapters
                  </span>
                </div>

                {/* Homework Uploads */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">📸 Homework Worksheets Scanned</span>
                  <span className="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                    {profile?.milestones.homeworkUploadsCount || 0} Scans
                  </span>
                </div>

                {/* Perfect quizzes */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">💯 Perfect Quizzes (100% Score)</span>
                  <span className="text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                    {profile?.milestones.quizPerfectScores || 0} Perfects
                  </span>
                </div>
              </div>
            </div>

            {/* Profile parameters checklist */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Profile Learning Parameters
                </h3>
              </header>

              <div className="space-y-3 font-sans">
                {/* Syllabus Board */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Board Board</span>
                  <span className="text-slate-700 dark:text-slate-200 capitalize">
                    {profile?.board || "CBSE"}
                  </span>
                </div>

                {/* Learning Speed */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Learning Speed</span>
                  <span className="text-slate-700 dark:text-slate-200 capitalize">
                    {profile?.learningSpeed || "Medium"} Speed
                  </span>
                </div>

                {/* Focus Subject */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Primary Focus Subject</span>
                  <span className="text-primary-purple">
                    {profile?.weakSubjects?.[0] || "Mathematics"}
                  </span>
                </div>

                {/* Preferred Language */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Preferred Language</span>
                  <span className="text-slate-700 dark:text-slate-200">
                    {profile?.preferredLanguage || "English"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Badges kabinet Grid */}
          <BadgeGrid earnedBadgeIds={profile?.badgesEarned || []} />
        </main>
      </div>
    </RoleGuard>
  );
}
