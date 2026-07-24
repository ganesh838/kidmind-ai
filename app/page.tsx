/**
 * KidMind AI — Primary Landing Page
 * State-of-the-art landing portal demonstrating EdTech platform features.
 * Features sky blue and soft purple aesthetic grids, interactive feature spotlights,
 * and quick-navigation links for registration.
 */

"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Brain, Clock, ShieldCheck, Trophy, Flame, ChevronRight, Check } from "lucide-react";
import Navbar from "../components/layout/Navbar";

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen">
      {/* Top Navbar */}
      <Navbar />

      {/* Hero Spotlight Section */}
      <section className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-24 text-center space-y-6 flex flex-col items-center select-text">
        {/* Animated glowing top tag */}
        <div className="inline-flex items-center gap-1.5 bg-primary-purple/10 border border-primary-purple/20 text-primary-purple px-4 py-1.5 rounded-full text-xs font-extrabold select-none animate-pulse">
          <Sparkles size={12} fill="currentColor" />
          Real-World EdTech Platform For Global Curriculum
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-display max-w-3xl leading-tight">
          Safe, Gamified
          <span className="block bg-gradient-to-r from-primary-purple to-primary-blue bg-clip-text text-transparent">
            AI-Powered Tutoring
          </span>
          for Curious Kids!
        </h1>

        <p className="text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed font-sans">
          KidMind AI is the ultimate child-safe homework assistant, study planner, and interactive tutor. Tailored to CBSE, ICSE, and global boards, it turns study time into an engaging game! 🚀✨
        </p>

        {/* Hero Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto pt-4">
          <Link
            href="/auth/signup"
            className="flex items-center justify-center gap-1.5 px-8 py-4 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-2xl text-sm font-extrabold shadow-md hover:shadow-lg active:scale-95 hover:brightness-105 transition-all w-full sm:w-auto"
          >
            Start Learning Free
            <ChevronRight size={16} />
          </Link>
          
          <Link
            href="/auth/login"
            className="flex items-center justify-center gap-1.5 px-8 py-4 bg-[var(--card-bg)] border border-[var(--card-border)] text-slate-700 dark:text-slate-300 rounded-2xl text-sm font-extrabold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all w-full sm:w-auto"
          >
            Log in to Dashboard
          </Link>
        </div>
      </section>

      {/* Quick Visual Features Spotlight */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 border-t border-[var(--card-border)] space-y-8 select-text">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-200 text-center font-display">
          Everything You Need to Conquer School! 🎓
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1: AI Chat */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-2xl space-y-4 hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-sky-100 dark:bg-sky-950/40 text-primary-blue rounded-xl flex items-center justify-center text-2xl shadow-inner">
                💡
              </div>
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                Interactive AI Chat Tutor
              </h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed font-sans">
                Adapts vocabulary instantly to the child's grade level. Explains concepts via <b>Story Mode</b>, asks questions in <b>Quiz Mode</b>, or guides using <b>Hint Mode</b>.
              </p>
            </div>
            <Link
              href="/auth/signup"
              className="text-xs font-extrabold text-primary-purple flex items-center gap-1 hover:underline pt-2 select-none"
            >
              Learn more <ChevronRight size={14} />
            </Link>
          </div>

          {/* Feature 2: Homework scanner */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-2xl space-y-4 hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 rounded-xl flex items-center justify-center text-2xl shadow-inner">
                📸
              </div>
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                OCR Homework Solver
              </h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed font-sans">
                Scan written sheets or textbook questions. Extracted via browser-based OCR with standard <b>Hint First Mode</b> to teach children instead of just giving answers!
              </p>
            </div>
            <Link
              href="/auth/signup"
              className="text-xs font-extrabold text-primary-purple flex items-center gap-1 hover:underline pt-2 select-none"
            >
              Learn more <ChevronRight size={14} />
            </Link>
          </div>

          {/* Feature 3: Streaks and badges */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-2xl space-y-4 hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/40 text-amber-500 rounded-xl flex items-center justify-center text-2xl shadow-inner animate-pulse">
                🏆
              </div>
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                XP & Streaks Gamification
              </h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed font-sans">
                Earn XP, level up across Beginner → Explorer → Champion levels, and unlock 25+ badges like *Math Wizard* and *Homework Hero* with confettis!
              </p>
            </div>
            <Link
              href="/auth/signup"
              className="text-xs font-extrabold text-primary-purple flex items-center gap-1 hover:underline pt-2 select-none"
            >
              Learn more <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Role specific spotlights */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 border-t border-[var(--card-border)] space-y-8 select-text">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-200 text-center font-display">
          Built For the Whole Education Loop 🏫
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Parent loop */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-2xl flex items-start gap-4 shadow-sm hover:border-primary-purple/10">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/40 rounded-xl flex items-center justify-center text-2xl shrink-0 select-none">
              👪
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                Parents Tracking & Settings
              </h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed font-sans">
                Link to your child's account instantly. Monitor screen time, review subject accuracy graphs, read privacy-safe AI conversation summaries, and configure daily screen time limits.
              </p>
              <ul className="text-[11px] font-bold text-slate-500 space-y-1 pt-1 select-none">
                <li className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> Weekly AI report card pdfs</li>
                <li className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> Weak subject alarms</li>
              </ul>
            </div>
          </div>

          {/* Teacher loop */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-2xl flex items-start gap-4 shadow-sm hover:border-primary-blue/10">
            <div className="w-12 h-12 bg-sky-100 dark:bg-sky-950/40 rounded-xl flex items-center justify-center text-2xl shrink-0 select-none">
              👩‍🏫
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">
                Teachers Classroom Analytics
              </h3>
              <p className="text-xs font-semibold text-slate-400 leading-relaxed font-sans">
                Create virtual classrooms and add students via codes. Assign homework worksheets, monitor individual/class average progress charts, and broadcast notices instantly.
              </p>
              <ul className="text-[11px] font-bold text-slate-500 space-y-1 pt-1 select-none">
                <li className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> Class-wide strength statistics</li>
                <li className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> Dynamic customized quiz generator</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA Footer */}
      <footer className="mt-auto py-8 border-t border-[var(--card-border)] text-center text-slate-400 text-xs font-semibold select-text">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 KidMind AI Platform. Built with Google Gemini & Next.js. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/auth/signup" className="hover:underline">Signup</Link>
            <Link href="/auth/login" className="hover:underline">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
