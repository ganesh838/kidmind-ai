/**
 * KidMind AI — Quiz Engine ResultScreen
 * Compiles final score tallies, calculates accuracy percentages, reveals XP bonuses,
 * and provides navigation redirects for retaking quizzes.
 */

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Trophy, Clock, Zap, Star, AlertTriangle, ArrowRight, RotateCcw, Home, Sparkles } from "lucide-react";
import canvasConfetti from "canvas-confetti";

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  timeTaken: number;
  xpEarned: number;
  subject: string;
  difficulty: string;
  onRetake: () => void;
}

export default function ResultScreen({
  score,
  totalQuestions,
  timeTaken,
  xpEarned,
  subject,
  difficulty,
  onRetake
}: ResultScreenProps) {
  const accuracy = Math.round((score / totalQuestions) * 100);
  const isPerfect = score === totalQuestions;
  const isGood = accuracy >= 70;

  // Format time (seconds -> min/sec)
  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    if (minutes === 0) return `${seconds} Secs`;
    return `${minutes} Min ${seconds} Secs`;
  };

  // Launch celebration confetti on results loading
  useEffect(() => {
    if (isGood) {
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        canvasConfetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        canvasConfetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isGood]);

  return (
    <div className="w-full max-w-xl mx-auto bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-center select-text">
      
      {/* Celebratory header emoji */}
      <div className="relative inline-flex items-center justify-center">
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-md ${
          isPerfect
            ? "bg-amber-50 dark:bg-amber-950/20 text-amber-500 animate-bounce"
            : isGood
            ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500"
            : "bg-sky-50 dark:bg-sky-950/20 text-sky-500"
        }`}>
          {isPerfect ? "👑" : isGood ? "🏆" : "💪"}
        </div>
        {isGood && (
          <Sparkles className="absolute -top-1 -right-1 text-yellow-500 animate-pulse" size={24} fill="currentColor" />
        )}
      </div>

      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-200 font-display">
          {isPerfect ? "Perfect Score! You're a Genius!" : isGood ? "Excellent Job! Super Score!" : "Great Effort! Keep Learning!"}
        </h2>
        <p className="text-xs font-semibold text-slate-400">
          Completed {subject} ({difficulty}) Quiz Session
        </p>
      </div>

      {/* Grid counters */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 my-2">
        {/* Score */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-3 rounded-xl flex flex-col items-center">
          <Trophy size={20} className="text-amber-500 mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Score</span>
          <span className="text-sm sm:text-base font-extrabold text-slate-700 dark:text-slate-200">
            {score}/{totalQuestions}
          </span>
        </div>

        {/* Time */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-3 rounded-xl flex flex-col items-center">
          <Clock size={20} className="text-sky-500 mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Time</span>
          <span className="text-xs sm:text-sm font-extrabold text-slate-700 dark:text-slate-200 truncate max-w-full">
            {formatTime(timeTaken)}
          </span>
        </div>

        {/* XP */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-3 rounded-xl flex flex-col items-center">
          <Zap size={20} className="text-orange-500 mb-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">XP Gained</span>
          <span className="text-sm sm:text-base font-extrabold text-orange-600 dark:text-orange-400 flex items-center gap-0.5">
            +{xpEarned}
          </span>
        </div>
      </div>

      {/* Accuracy card */}
      <div className="bg-gradient-to-tr from-sky-50/50 to-purple-50/50 dark:from-sky-950/10 dark:to-purple-950/10 border border-[var(--card-border)] p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-2 text-left">
          <Star size={24} className="text-yellow-500" fill="currentColor" />
          <div>
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Quiz Accuracy: {accuracy}%
            </span>
            <span className="block text-[10px] font-semibold text-slate-400">
              {isPerfect
                ? "Perfect streak! Unlocked extra Level XP!"
                : accuracy >= 70
                ? "Excellent performance! Badge milestone completed!"
                : "Try reviewing hints on weak answers!"}
            </span>
          </div>
        </div>
      </div>

      {/* Weak area suggestions if score < total */}
      {score < totalQuestions && (
        <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-950/15 border border-amber-200/40 p-3.5 rounded-xl text-left">
          <AlertTriangle size={18} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 animate-pulse" />
          <div className="space-y-1">
            <span className="block text-xs font-bold text-amber-800 dark:text-amber-400">
              Learning Focus Suggested:
            </span>
            <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              We identified 1 or 2 areas where you got stuck. Don't worry! Hop over to our <b>AI Chat</b> and toggle <b>Story Mode</b> for "{subject}" to clear those concepts inside a fun narrative! 🚀📚
            </p>
          </div>
        </div>
      )}

      {/* Footer navigation bars */}
      <footer className="flex flex-col sm:flex-row items-center gap-2 border-t border-[var(--card-border)] pt-5">
        <button
          onClick={onRetake}
          className="flex items-center justify-center gap-1.5 px-5 py-3 border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-extrabold w-full sm:w-1/2 transition-colors"
          id="quiz-retake-btn"
        >
          <RotateCcw size={14} />
          Retake Quiz Session
        </button>

        <Link
          href="/student/dashboard"
          className="flex items-center justify-center gap-1.5 px-5 py-3 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all w-full sm:w-1/2"
        >
          <Home size={14} />
          Back to Dashboard
          <ArrowRight size={14} />
        </Link>
      </footer>
    </div>
  );
}
