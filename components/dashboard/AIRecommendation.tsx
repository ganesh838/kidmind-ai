/**
 * KidMind AI — Dashboard AIRecommendation Card
 * Generates focus tips, weak subjects highlights, and personalized action items.
 */

"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Brain, AlertTriangle } from "lucide-react";
import { StudentProfile } from "../../store/studentStore";

interface AIRecommendationProps {
  profile: StudentProfile | null;
}

export default function AIRecommendation({ profile }: AIRecommendationProps) {
  const getRecommendation = () => {
    if (!profile) {
      return {
        title: "Start your learning journey! 🚀",
        description: "Hop into our AI Chat room or test your skills in a CBSE quiz. Let's unlock your first badge today!",
        subject: "General Knowledge",
        ctaText: "Ask KidMind AI 💡",
        ctaLink: "/student/chat"
      };
    }

    const weak = profile.weakSubjects?.[0] || "Mathematics";
    const board = profile.board || "CBSE";

    if (profile.xpPoints < 100) {
      return {
        title: `Strengthen your ${weak}! 📐`,
        description: `We noticed ${weak} is on your focus list. Let's do a quick, fun explanation using Story Mode to clear those doubts!`,
        subject: weak,
        ctaText: "Learn with Stories 📖",
        ctaLink: "/student/chat"
      };
    }

    // Default high streak focus recommendation
    return {
      title: `Keep up the ${board} streak! 🔥`,
      description: `You're doing fantastic! Take a quick 5-question Quiz on ${weak} today to test your conceptual clarity and earn bonus XP!`,
      subject: weak,
      ctaText: "Take Subject Quiz 🧠",
      ctaLink: "/student/quiz"
    };
  };

  const rec = getRecommendation();

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/15 dark:to-orange-950/15 border border-amber-200/50 dark:border-amber-900/30 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm select-text">
      
      {/* Visual content */}
      <div className="flex items-start gap-3 max-w-xl">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xl shrink-0 select-none animate-pulse">
          💡
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-extrabold text-amber-800 dark:text-amber-400 flex items-center gap-1">
            <Sparkles size={14} fill="currentColor" />
            {rec.title}
          </h4>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
            {rec.description}
          </p>
        </div>
      </div>

      {/* Action button */}
      <Link
        href={rec.ctaLink}
        className="flex items-center justify-center gap-1 px-5 py-3 bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl text-xs font-extrabold shadow-md active:scale-95 transition-all self-stretch md:self-auto hover:shadow-lg whitespace-nowrap"
      >
        {rec.ctaText}
        <ArrowRight size={12} />
      </Link>
    </div>
  );
}
