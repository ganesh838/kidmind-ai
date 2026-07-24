/**
 * KidMind AI — Gamification XPBar
 * Sleek, visually gorgeous level indicator bar showing active student levels,
 * accumulated XP points, and a progress percentage towards level-ups.
 */

"use client";

import React from "react";
import { Award, Trophy, Star } from "lucide-react";
import { getLevelInfo } from "../../lib/gamification/xpEngine";

interface XPBarProps {
  xp: number;
}

export default function XPBar({ xp }: XPBarProps) {
  const levelInfo = getLevelInfo(xp);
  
  // Calculate percentage progress inside the current bracket
  const totalXpInBracket = levelInfo.maxXp - levelInfo.minXp;
  const currentXpInBracket = xp - levelInfo.minXp;
  const percent = Math.min(Math.round((currentXpInBracket / totalXpInBracket) * 100), 100);

  return (
    <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] p-4 sm:p-5 rounded-2xl shadow-sm space-y-3.5 select-text">
      {/* Level descriptor */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 flex items-center justify-center text-xl shadow-inner">
            {levelInfo.emoji}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                Level {levelInfo.level}: {levelInfo.title}
              </h3>
              <span className="bg-primary-purple/10 text-primary-purple dark:bg-primary-purple/20 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full select-none">
                Active Tier
              </span>
            </div>
            <p className="text-[10px] font-bold text-slate-400">
              {levelInfo.maxXp - xp} XP needed to Level Up! 🚀
            </p>
          </div>
        </div>

        {/* Total count */}
        <div className="text-right">
          <span className="block text-xs font-extrabold text-primary-purple">
            {xp} Total XP
          </span>
          <span className="block text-[9px] font-bold text-slate-400">
            {percent}% Completed
          </span>
        </div>
      </div>

      {/* Progress slider bar */}
      <div className="space-y-1.5 select-none">
        <div className="w-full h-3.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/40 dark:border-slate-800/40 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-primary-blue to-primary-purple rounded-full transition-all duration-500 flex items-center justify-end px-1 shadow-inner"
            style={{ width: `${percent}%` }}
          >
            {percent > 15 && (
              <span className="text-[8px] font-extrabold text-white scale-90">
                ⭐
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] font-extrabold text-slate-400 px-1">
          <span>{levelInfo.minXp} XP</span>
          <span>{levelInfo.maxXp} XP</span>
        </div>
      </div>
    </div>
  );
}
