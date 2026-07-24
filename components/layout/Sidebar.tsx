/**
 * KidMind AI — Chat Subject Sidebar
 * Provides subject filters, active status counters, and regional language indicators.
 * Built for responsive layouts (slides in on mobile, sticks on desktop).
 */

"use client";

import React from "react";
import { BookOpen, HelpCircle, Code, Globe, GraduationCap, Compass } from "lucide-react";
import { useChatStore } from "../../store/chatStore";

export interface SubjectItem {
  name: string;
  emoji: string;
  color: string; // Tailwind color class for active selection
  bgColor: string; // Tailwind bg color class
  icon: React.ComponentType<any>;
}

export const SUBJECTS: SubjectItem[] = [
  { name: "Mathematics", emoji: "📐", color: "text-sky-600 dark:text-sky-400", bgColor: "bg-sky-50 dark:bg-sky-950/20", icon: Compass },
  { name: "Science", emoji: "🔬", color: "text-emerald-600 dark:text-emerald-400", bgColor: "bg-emerald-50 dark:bg-emerald-950/20", icon: Globe },
  { name: "English", emoji: "✍️", color: "text-purple-600 dark:text-purple-400", bgColor: "bg-purple-50 dark:bg-purple-950/20", icon: BookOpen },
  { name: "Social Studies", emoji: "🏰", color: "text-amber-600 dark:text-amber-400", bgColor: "bg-amber-50 dark:bg-amber-950/20", icon: GraduationCap },
  { name: "Coding", emoji: "💻", color: "text-rose-600 dark:text-rose-400", bgColor: "bg-rose-50 dark:bg-rose-950/20", icon: Code },
  { name: "General Knowledge", emoji: "🗺️", color: "text-indigo-600 dark:text-indigo-400", bgColor: "bg-indigo-50 dark:bg-indigo-950/20", icon: HelpCircle }
];

export default function Sidebar() {
  const activeSubject = useChatStore((state) => state.activeSubject);
  const setActiveSubject = useChatStore((state) => state.setActiveSubject);
  const conversations = useChatStore((state) => state.conversations);

  return (
    <aside className="w-full md:w-64 bg-[var(--card-bg)] border-r border-[var(--card-border)] p-4 flex flex-col gap-4">
      <div>
        <h2 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">
          Select Subject
        </h2>
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-2 pb-2 md:pb-0 scrollbar-none">
          {SUBJECTS.map((subject) => {
            const IconComponent = subject.icon;
            const isActive = activeSubject === subject.name;
            const messageCount = conversations[subject.name]?.length || 0;

            return (
              <button
                key={subject.name}
                onClick={() => setActiveSubject(subject.name)}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap md:whitespace-normal transition-all w-full text-left ${
                  isActive
                    ? `${subject.bgColor} ${subject.color} ring-2 ring-primary-purple/10`
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{subject.emoji}</span>
                  <span className="hidden sm:inline md:inline">{subject.name}</span>
                </div>
                
                {messageCount > 0 && (
                  <span className="hidden md:inline bg-primary-purple/10 text-primary-purple dark:bg-primary-purple/20 text-xs px-2 py-0.5 rounded-full">
                    {messageCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mini safety reminder */}
      <div className="hidden md:flex flex-col gap-2 bg-gradient-to-tr from-sky-50 to-purple-50 dark:from-sky-950/10 dark:to-purple-950/10 border border-sky-100 dark:border-sky-900/30 p-3 rounded-2xl mt-auto">
        <span className="text-xs font-extrabold text-sky-800 dark:text-sky-400 flex items-center gap-1">
          🔒 Child Safe Mode
        </span>
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 leading-normal">
          All responses from KidMind AI are filtered and 100% appropriate for children.
        </p>
      </div>
    </aside>
  );
}
