/**
 * KidMind AI — Quiz OptionButton
 * Renders multiple-choice answers, providing colorful highlights on validation states.
 */

"use client";

import React from "react";
import { Check, X } from "lucide-react";

interface OptionButtonProps {
  option: string;
  isSelected: boolean;
  isCorrectAnswer: boolean;
  isAnswered: boolean;
  onClick: () => void;
}

export default function OptionButton({
  option,
  isSelected,
  isCorrectAnswer,
  isAnswered,
  onClick
}: OptionButtonProps) {
  let btnClasses = "bg-[var(--card-bg)] border-[var(--card-border)] text-slate-700 dark:text-slate-300 hover:border-primary-purple/40 hover:bg-slate-50 dark:hover:bg-slate-800/40";
  let badgeClasses = "bg-slate-100 dark:bg-slate-800 text-slate-500";
  let icon = null;

  if (isAnswered) {
    if (isCorrectAnswer) {
      btnClasses = "bg-emerald-500 border-emerald-500 text-white shadow-md scale-101";
      badgeClasses = "bg-emerald-600 text-white";
      icon = <Check size={14} className="stroke-[3]" />;
    } else if (isSelected) {
      btnClasses = "bg-rose-500 border-rose-500 text-white shadow-sm";
      badgeClasses = "bg-rose-600 text-white";
      icon = <X size={14} className="stroke-[3]" />;
    } else {
      btnClasses = "bg-[var(--card-bg)] border-[var(--card-border)] text-slate-400 dark:text-slate-600 opacity-60 cursor-not-allowed";
    }
  } else if (isSelected) {
    btnClasses = "bg-primary-purple border-primary-purple text-white shadow-sm ring-2 ring-primary-purple/20";
    badgeClasses = "bg-primary-purple-dark text-white bg-purple-700";
  }

  return (
    <button
      onClick={onClick}
      disabled={isAnswered}
      className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl border text-sm font-bold text-left transition-all select-text ${btnClasses}`}
    >
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0 select-none ${badgeClasses}`}>
        {icon ? icon : "🎯"}
      </div>
      <span className="flex-1 leading-normal">{option}</span>
    </button>
  );
}
