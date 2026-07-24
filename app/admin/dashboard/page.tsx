/**
 * KidMind AI — Admin Panel Dashboard Page
 * Connects global analytics widgets, AI expenses bill monitoring,
 * and child-safety moderation activity alerts. protected via RoleGuard.
 */

"use client";

import React, { useState } from "react";
import { Sparkles, ShieldCheck, Users, BarChart3, AlertCircle, TrendingUp, DollarSign, Activity } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";

export default function AdminDashboard() {
  const [stats] = useState({
    totalUsers: 1420,
    studentsCount: 890,
    parentsCount: 420,
    teachersCount: 110,
    dailyActive: 310
  });

  const [aiUsage] = useState([
    { model: "Claude 3.5 Sonnet (Primary Explanations)", calls: 1450, cost: 43.50, color: "bg-orange-500" },
    { model: "OpenAI GPT-4o (Reasoning & Coding)", calls: 820, cost: 16.40, color: "bg-emerald-500" },
    { model: "Google Gemini 1.5 (Multimodal OCR)", calls: 640, cost: 4.48, color: "bg-sky-500" },
    { model: "Groq Llama 3 (Fast definitions / Hints)", calls: 1980, cost: 0.99, color: "bg-rose-500" }
  ]);

  const [moderationLogs] = useState([
    { id: "log1", user: "student_482", subject: "Self-Harm filter", detail: "Attempted query on self-harm. Safely redirected.", date: "Today, 10:15 AM" },
    { id: "log2", user: "student_982", subject: "Profanity check", detail: "Filtered slang in English conversation. Saved clean.", date: "Yesterday, 3:30 PM" }
  ]);

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center text-2xl shadow-inner shrink-0 select-none animate-pulse">
              🛡️
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                KidMind Platform Administration Panel
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Track global student signups, evaluate server-side AI billing costs, and audit child safety content moderation logs.
              </p>
            </div>
          </div>

          {/* Quick counters grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Active Users */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Users size={24} className="text-primary-blue" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">Registered Users</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                {stats.totalUsers} Accounts
              </span>
            </div>

            {/* Daily active */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Activity size={24} className="text-emerald-500 animate-pulse" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">Daily Active Users</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                {stats.dailyActive} DAU
              </span>
            </div>

            {/* AI Calls total */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <TrendingUp size={24} className="text-primary-purple" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">AI Queries Served</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                4,890 Calls
              </span>
            </div>

            {/* Total Expense */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <DollarSign size={24} className="text-amber-500" />
              <span className="block text-[9px] font-bold text-slate-400 uppercase">AI Billing Total</span>
              <span className="block text-base font-extrabold text-slate-700 dark:text-slate-200">
                $65.37 USD
              </span>
            </div>
          </div>

          {/* AI Usage billing & safety audit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* AI Usage billing */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <DollarSign size={16} className="text-amber-500" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Model Expense billing breakdown
                </h3>
              </header>

              <div className="space-y-3 font-sans">
                {aiUsage.map((ai) => (
                  <div key={ai.model} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>{ai.model}</span>
                      <span>${ai.cost.toFixed(2)} USD</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className={`h-full ${ai.color}`} style={{ width: `${(ai.cost / 65) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety logs alerts */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <AlertCircle size={16} className="text-rose-500 animate-pulse" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Moderate Safety Log Flags
                </h3>
              </header>

              <div className="space-y-2.5">
                {moderationLogs.map((log) => (
                  <div key={log.id} className="p-3 border border-rose-200/50 dark:border-rose-900/30 rounded-xl space-y-1 bg-rose-50/20 dark:bg-rose-950/5 leading-normal">
                    <div className="flex justify-between text-[9px] font-extrabold">
                      <span className="text-rose-600 dark:text-rose-400 capitalize">
                        ⚠️ Alert: {log.subject}
                      </span>
                      <span className="text-slate-400">{log.date}</span>
                    </div>
                    <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                      User: <b>{log.user}</b> • {log.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}
