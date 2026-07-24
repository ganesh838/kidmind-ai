/**
 * KidMind AI — Gamification StreakCounter
 * Displays breathing flame icons, explains streak rules, and motivates students
 * to keep learning consecutive days.
 */

"use client";

import React from "react";
import { Flame, Star, Sparkles, Trophy } from "lucide-react";

interface StreakCounterProps {
  streakDays: number;
}

export default function StreakCounter({ streakDays }: StreakCounterProps) {
  const getStreakMotivationalText = () => {
    if (streakDays >= 30) {
      return "Absolute Legend! You have completed a 30-Day learning challenge! Unlocked the Month Master crown! 👑🔥";
    }
    if (streakDays >= 7) {
      return "Incredible! You're on a weekly learning streak! Keep learning tomorrow to reach the next milestone! 🥈🚀";
    }
    if (streakDays >= 3) {
      return "Excellent learning streak active! You've unlocked the 3-Day Fire badge! Keep it up! 🥉✨";
    }
    return "Great job! Log in tomorrow to increase your learning streak and double your login XP points! 🌅⚡";
  };

  const nextMilestone = streakDays < 3 ? 3 : streakDays < 7 ? 7 : 30;
  const daysNeeded = nextMilestone - streakDays;

  return (
    <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4 flex flex-col items-center text-center select-text">
      
      {/* Breather fire container */}
      <div className="relative inline-flex items-center justify-center p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200/40 rounded-2xl w-20 h-20 animate-streak-fire select-none">
        <Flame size={44} className="text-orange-600 dark:text-orange-400" fill="currentColor" />
        <span className="absolute text-base font-extrabold text-white bg-slate-900 px-2 py-0.5 rounded-full -bottom-1 border border-orange-500 font-display">
          {streakDays}
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
          {streakDays}-Day Learning Streak!
        </h3>
        <p className="text-[10px] font-bold text-slate-400 max-w-xs mx-auto leading-relaxed">
          {getStreakMotivationalText()}
        </p>
      </div>

      {/* Streak rules description */}
      {streakDays < 30 && (
        <div className="w-full bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] px-4 py-2.5 rounded-xl flex items-center justify-between text-[10px] font-extrabold text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Trophy size={12} className="text-amber-500" />
            Next Goal: {nextMilestone}-Day Streak
          </span>
          <span className="text-primary-purple">
            {daysNeeded} {daysNeeded === 1 ? "day" : "days"} left!
          </span>
        </div>
      )}
    </div>
  );
}
