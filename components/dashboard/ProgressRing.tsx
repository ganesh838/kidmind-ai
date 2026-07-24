/**
 * KidMind AI — Dashboard ProgressRing
 * Premium, animated SVG circular progress trackers for EdTech subject parameters.
 */

"use client";

import React from "react";
import { BookOpen } from "lucide-react";

interface ProgressRingProps {
  subjectName: string;
  percentage: number;
  emoji: string;
  colorClass: string; // stroke color (e.g., #4FC3F7)
  lessonsFinished: number;
}

export default function ProgressRing({
  subjectName,
  percentage,
  emoji,
  colorClass,
  lessonsFinished
}: ProgressRingProps) {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex items-center justify-between shadow-sm hover:shadow-md hover:border-primary-purple/20 transition-all select-text">
      
      {/* Subject meta description */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] flex items-center justify-center text-xl shadow-inner shrink-0 select-none">
          {emoji}
        </div>
        <div className="min-w-0">
          <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-200 truncate">
            {subjectName}
          </h4>
          <span className="block text-[9px] font-bold text-slate-400">
            {lessonsFinished} {lessonsFinished === 1 ? "Session" : "Sessions"} completed
          </span>
        </div>
      </div>

      {/* SVG Circular progress ring */}
      <div className="relative w-16 h-16 shrink-0 flex items-center justify-center select-none">
        <svg className="w-full h-full transform -rotate-90">
          {/* Base circle background */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="transparent"
            stroke="var(--card-border)"
            className="dark:stroke-slate-800"
            strokeWidth="5"
          />
          {/* Active progress fill */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="transparent"
            stroke={colorClass}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            strokeWidth="5"
          />
        </svg>
        {/* Center percentage text */}
        <span className="absolute text-[10px] font-extrabold text-slate-600 dark:text-slate-300">
          {percentage}%
        </span>
      </div>
    </div>
  );
}
