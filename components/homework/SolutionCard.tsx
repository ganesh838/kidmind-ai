/**
 * KidMind AI — Homework SolutionCard
 * Displays the final solved explanation with pedagogical toggles.
 * Features a Hint-First toggle, difficulty level parameters, and estimated solving timers.
 */

"use client";

import React, { useState } from "react";
import { Sparkles, Trophy, Lightbulb, Clock, CheckCircle2, AlertTriangle, Eye, EyeOff } from "lucide-react";

interface SolutionCardProps {
  solutionText: string;
  subject: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  estimatedTimeMinutes?: number;
}

export default function SolutionCard({
  solutionText,
  subject,
  difficulty = "Medium",
  estimatedTimeMinutes = 5
}: SolutionCardProps) {
  const [hintFirst, setHintFirst] = useState(true);
  const [showSolution, setShowSolution] = useState(false);

  // Extract hints and solution blocks from the AI generated text
  const getHintsAndSolution = () => {
    // If the text contains structured indicators, we separate them
    const textLower = solutionText.toLowerCase();
    
    // Find index of standard solution markers
    const solutionMarker = solutionText.match(/step|solution|answer|cooking/i);
    const solutionIndex = solutionMarker ? solutionMarker.index || 200 : 200;

    const hintSection = solutionText.slice(0, solutionIndex);
    const solutionSection = solutionText.slice(solutionIndex);

    return {
      hints: hintSection.trim(),
      fullSolution: solutionSection.trim() || solutionText
    };
  };

  const { hints, fullSolution } = getHintsAndSolution();

  return (
    <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm space-y-4">
      {/* Solution Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[var(--card-border)] pb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl shadow-inner">
            🧙‍♂️
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              KidMind AI Master Answer Key
            </h3>
            <p className="text-[10px] font-bold text-slate-400">
              Adaptive solution mapped to {subject} curriculum
            </p>
          </div>
        </div>

        {/* Metadatas */}
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <span className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 px-2.5 py-1 rounded-full border border-amber-200/40">
            <Trophy size={10} fill="currentColor" />
            {difficulty}
          </span>
          <span className="flex items-center gap-1 bg-sky-50 dark:bg-sky-950/20 text-sky-700 dark:text-sky-400 px-2.5 py-1 rounded-full border border-sky-200/40">
            <Clock size={10} />
            {estimatedTimeMinutes} Min
          </span>
        </div>
      </header>

      {/* Pedagogical Hint Selector */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/15 dark:to-orange-950/15 border border-amber-100/60 dark:border-amber-900/30 p-3.5 rounded-xl space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-amber-800 dark:text-amber-400 flex items-center gap-1">
            <Lightbulb size={16} fill="currentColor" className="text-amber-500 animate-pulse" />
            Hint First Mode Active
          </span>
          <button
            onClick={() => setHintFirst(!hintFirst)}
            className="text-[10px] font-extrabold text-primary-purple hover:underline"
          >
            {hintFirst ? "Disable Hint Mode" : "Enable Hint Mode"}
          </button>
        </div>
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 leading-normal">
          It is best to try solving it yourself using the clues below before checking the step-by-step master solution!
        </p>

        {hintFirst && (
          <div className="bg-[var(--card-bg)] border border-amber-200/50 dark:border-amber-900/40 p-3 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 leading-relaxed mt-2 whitespace-pre-wrap select-text">
            {hints}
          </div>
        )}
      </div>

      {/* Full master solution block */}
      {(!hintFirst || showSolution) ? (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={16} />
            Step-by-Step Resolution
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-4 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap select-text font-sans">
            {fullSolution}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-6 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-900/10 text-center gap-3">
          <AlertTriangle size={24} className="text-amber-500" />
          <div>
            <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
              Step-by-Step Solution is hidden
            </h4>
            <p className="text-[10px] font-semibold text-slate-400">
              Click below once you are ready to check your final calculations!
            </p>
          </div>
          <button
            onClick={() => setShowSolution(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl text-xs font-extrabold shadow-sm active:scale-95 transition-all"
          >
            <Eye size={12} />
            Reveal Master Solution
          </button>
        </div>
      )}
    </div>
  );
}
