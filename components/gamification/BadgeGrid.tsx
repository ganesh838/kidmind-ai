/**
 * KidMind AI — Gamification BadgeGrid
 * Showcases the student's earned badges collections. Includes category filter tags
 * and detailed instruction overlays explaining how to unlock locked badges.
 */

"use client";

import React, { useState } from "react";
import { Award, Lock, Sparkles, Trophy } from "lucide-react";
import { PLATFORM_BADGES, Badge } from "../../lib/gamification/xpEngine";

interface BadgeGridProps {
  earnedBadgeIds: string[];
}

const CATEGORIES = [
  { id: "all", name: "All Badges" },
  { id: "streak", name: "🔥 Streaks" },
  { id: "math", name: "📐 Math" },
  { id: "science", name: "🔬 Science" },
  { id: "quiz", name: "🧠 Quizzes" },
  { id: "general", name: "✨ Milestones" }
];

export default function BadgeGrid({ earnedBadgeIds }: BadgeGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const earnedSet = new Set(earnedBadgeIds);

  const filteredBadges = PLATFORM_BADGES.filter((badge) => {
    if (activeCategory === "all") return true;
    return badge.category === activeCategory;
  });

  return (
    <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm space-y-5">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--card-border)] pb-3">
        <div className="flex items-center gap-2">
          <Trophy size={18} className="text-primary-purple" />
          <div>
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              Badge Collection ({earnedBadgeIds.length} / {PLATFORM_BADGES.length})
            </h3>
            <p className="text-[10px] font-bold text-slate-400">
              Complete chat sessions and CBSE quizzes to unlock achievements!
            </p>
          </div>
        </div>
      </header>

      {/* Category filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none select-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-[10px] font-extrabold whitespace-nowrap border transition-colors ${
              activeCategory === cat.id
                ? "bg-primary-purple border-primary-purple text-white shadow-sm"
                : "bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-900/40 dark:border-slate-800 dark:text-slate-400 hover:border-slate-300"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Badges Display Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 select-text">
        {filteredBadges.map((badge) => {
          const isUnlocked = earnedSet.has(badge.id);

          return (
            <div
              key={badge.id}
              className={`border p-3.5 rounded-2xl flex flex-col items-center justify-center text-center gap-2 transition-all group ${
                isUnlocked
                  ? "bg-gradient-to-tr from-sky-50/20 to-purple-50/20 border-primary-purple/30 shadow-sm"
                  : "bg-slate-50/50 border-slate-200 dark:bg-slate-900/10 dark:border-slate-800 opacity-60"
              }`}
            >
              {/* Badge Icon circle */}
              <div className={`relative w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-inner select-none ${
                isUnlocked
                  ? "bg-white dark:bg-slate-800 scale-102 group-hover:rotate-12 transition-transform"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-400"
              }`}>
                {isUnlocked ? badge.icon : <Lock size={16} className="text-slate-400 dark:text-slate-600" />}
                
                {isUnlocked && (
                  <span className="absolute -top-0.5 -right-0.5 text-xs animate-ping [animation-duration:3s]">
                    ✨
                  </span>
                )}
              </div>

              {/* Title & Desc */}
              <div className="space-y-0.5">
                <span className={`block text-xs font-extrabold ${
                  isUnlocked ? "text-slate-800 dark:text-slate-200" : "text-slate-400 dark:text-slate-600"
                }`}>
                  {badge.name}
                </span>
                <span className="block text-[9px] font-semibold text-slate-400 leading-normal max-w-[120px] mx-auto">
                  {badge.description}
                </span>
              </div>

              {/* Unlocked tag */}
              {isUnlocked ? (
                <span className="bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 text-[8px] font-extrabold px-1.5 py-0.5 rounded-full select-none">
                  Unlocked! 🎉
                </span>
              ) : (
                <span className="bg-slate-200/55 dark:bg-slate-800 text-[8px] font-extrabold text-slate-400 px-1.5 py-0.5 rounded-full select-none">
                  Locked
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
