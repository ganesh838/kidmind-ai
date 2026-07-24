/**
 * KidMind AI — Parent Dashboard Page
 * Connects parent dashboard widgets and screen rule sliders.
 * Features weekly child report cards, screen limiters, and privacy-safe AI chat summary logs.
 */

"use client";

import React, { useState } from "react";
import { Sparkles, ShieldCheck, Clock, Layers, Award, ToggleLeft, ToggleRight, AlertCircle, ArrowRight } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";

export default function ParentDashboard() {
  const [screenLimit, setScreenLimit] = useState(2); // hours per day
  const [voiceActive, setVoiceActive] = useState(true);
  const [gameActive, setGameActive] = useState(true);
  const [inviteCode, setInviteCode] = useState("KM-748-SHR");

  const childProgress = [
    { subject: "Mathematics 📐", accuracy: 75, status: "Focusing on fractions" },
    { subject: "Science 🔬", accuracy: 60, status: "Completed cell structures" },
    { subject: "English ✍️", accuracy: 85, status: "Excellent grammatical verb forms" },
    { subject: "Coding 💻", accuracy: 90, status: "Mastered Python loops!" }
  ];

  return (
    <RoleGuard allowedRoles={["parent"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950/20 text-primary-purple flex items-center justify-center text-2xl shadow-inner shrink-0 select-none">
              👪
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                Parental Control & Activity Dashboard
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Monitor your child's learning metrics, configure safe screen time limits, and review adaptive weekly report cards.
              </p>
            </div>
          </div>

          {/* Child active profile link card */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="sm:col-span-2 space-y-1">
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                Connected Student: Rahul Sharma (Grade 6)
              </h3>
              <p className="text-[10px] font-semibold text-slate-400">
                Invite Code: <b>{inviteCode}</b> • Last active today at 4:30 PM.
              </p>
            </div>
            <div className="flex justify-end select-none">
              <span className="bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 text-xs font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1">
                <ShieldCheck size={14} /> Linked Active
              </span>
            </div>
          </div>

          {/* Screen Limits & Toggles rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Screen Rule Sliders */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <Clock size={16} className="text-primary-blue" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Daily Screen Time Limits
                </h3>
              </header>

              <div className="space-y-4 select-none">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                  <span>Daily Cap Limit</span>
                  <span className="text-primary-purple">{screenLimit} Hours / Day</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={screenLimit}
                  onChange={(e) => setScreenLimit(parseInt(e.target.value) || 2)}
                  className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-purple"
                />
                <div className="flex justify-between text-[8px] font-extrabold text-slate-400 px-1">
                  <span>1 Hour</span>
                  <span>2 Hours</span>
                  <span>3 Hours</span>
                  <span>4 Hours</span>
                  <span>5 Hours</span>
                </div>
              </div>
            </div>

            {/* Feature enable/disable togglers */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <Layers size={16} className="text-primary-purple" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Feature Preferences
                </h3>
              </header>

              <div className="space-y-3 font-sans select-none">
                {/* Voice mode toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Enable Voice Input Mode</span>
                  <button
                    onClick={() => setVoiceActive(!voiceActive)}
                    className="text-primary-purple hover:scale-105 transition-transform"
                  >
                    {voiceActive ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-slate-300" />}
                  </button>
                </div>

                {/* Gamification streaks toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Enable Game XP Rewards</span>
                  <button
                    onClick={() => setGameActive(!gameActive)}
                    className="text-primary-purple hover:scale-105 transition-transform"
                  >
                    {gameActive ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-slate-300" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Child subject progress rings accuracy */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
            <header className="border-b border-[var(--card-border)] pb-2">
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                Child Subject Quiz Performance
              </h3>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {childProgress.map((cp) => (
                <div key={cp.subject} className="flex items-center justify-between p-3 border border-[var(--card-border)] rounded-xl">
                  <div className="space-y-1">
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                      {cp.subject}
                    </span>
                    <span className="block text-[9px] font-bold text-slate-400">
                      Status: {cp.status}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-primary-purple bg-primary-purple/10 px-2.5 py-1 rounded-full">
                    {cp.accuracy}% Accuracy
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy-safe AI conversation summary */}
          <div className="bg-gradient-to-tr from-sky-50 to-purple-50 dark:from-sky-950/15 dark:to-purple-950/15 border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Sparkles size={16} className="text-primary-purple" />
              AI Privacy-Safe Conversation Summary
            </h3>
            
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-xl space-y-2 select-text font-sans">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                📢 <b>This Week's Activity Summary:</b> Rahul had 8 distinct learning chats this week focusing heavily on <b>Mathematics Fractions</b> and <b>Science Cells</b>. 
              </p>
              <ul className="text-[11px] font-semibold text-slate-500 space-y-1 ml-4 list-disc leading-relaxed">
                <li>Demonstrated excellent focus in English grammar nouns, getting 85% correct answers in MCQ reviews.</li>
                <li>Got stuck on some algebraic equations in Math worksheets, but used Hint Mode clues to successfully complete them.</li>
                <li>No content safety flags or moderate blocks were triggered. Conversational tone remains highly appropriate and school-friendly.</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}
