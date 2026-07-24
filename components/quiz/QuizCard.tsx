/**
 * KidMind AI — Quiz Engine QuizCard
 * Powers individual question layouts, timer tickers, hint disclosures, and answer checking.
 */

"use client";

import React, { useState } from "react";
import { HelpCircle, Lightbulb, Sparkles, Check, X, ArrowRight, Brain } from "lucide-react";
import { QuizQuestion } from "../../lib/hooks/useQuiz";
import OptionButton from "./OptionButton";

interface QuizCardProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  isAnswered: boolean;
  onSubmit: (answer: string) => void;
  onNext: () => void;
  onBuyHint: () => boolean;
  hintUnlocked: boolean;
  score: number;
}

export default function QuizCard({
  question,
  currentIndex,
  totalQuestions,
  isAnswered,
  onSubmit,
  onNext,
  onBuyHint,
  hintUnlocked,
  score
}: QuizCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [fillText, setFillText] = useState("");
  const [boughtHint, setBoughtHint] = useState(hintUnlocked);

  const handleMCQSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    onSubmit(option);
  };

  const handleBooleanSelect = (val: boolean) => {
    if (isAnswered) return;
    const answer = val ? "True" : "False";
    setSelectedOption(answer);
    onSubmit(answer);
  };

  const handleFillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAnswered || !fillText.trim()) return;
    setSelectedOption(fillText);
    onSubmit(fillText);
  };

  const handleHintClick = () => {
    if (boughtHint) return;
    const success = onBuyHint();
    if (success) {
      setBoughtHint(true);
    }
  };

  // Reset local states on question index changes
  React.useEffect(() => {
    setSelectedOption(null);
    setFillText("");
    setBoughtHint(hintUnlocked);
  }, [currentIndex, hintUnlocked]);

  const progressPercent = ((currentIndex) / totalQuestions) * 100;
  const isCorrect = isAnswered && selectedOption?.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();

  return (
    <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
      {/* Top progress metadata */}
      <header className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400">
          <span className="flex items-center gap-1">
            <Brain size={14} className="text-primary-purple" />
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="text-primary-purple">{score} Points Earned</span>
        </div>
        
        {/* Dynamic visual progress bar */}
        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-blue to-primary-purple transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Question context */}
      <main className="space-y-4">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display leading-normal select-text">
          {question.question}
        </h2>

        {/* Inputs based on type */}
        <div className="space-y-2">
          {question.type === "mcq" && question.options && (
            <div className="grid grid-cols-1 gap-2.5">
              {question.options.map((opt) => (
                <OptionButton
                  key={opt}
                  option={opt}
                  isSelected={selectedOption === opt}
                  isCorrectAnswer={opt === question.correctAnswer}
                  isAnswered={isAnswered}
                  onClick={() => handleMCQSelect(opt)}
                />
              ))}
            </div>
          )}

          {question.type === "boolean" && (
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleBooleanSelect(true)}
                disabled={isAnswered}
                className={`py-3.5 px-5 rounded-xl text-sm font-extrabold transition-all border ${
                  isAnswered && question.correctAnswer === "True"
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-md scale-102"
                    : isAnswered && selectedOption === "True" && question.correctAnswer !== "True"
                    ? "bg-rose-500 border-rose-500 text-white shadow-sm"
                    : selectedOption === "True"
                    ? "bg-primary-purple border-primary-purple text-white"
                    : "bg-[var(--card-bg)] border-[var(--card-border)] text-slate-700 dark:text-slate-300 hover:border-primary-purple/40"
                }`}
              >
                👍 True
              </button>
              <button
                onClick={() => handleBooleanSelect(false)}
                disabled={isAnswered}
                className={`py-3.5 px-5 rounded-xl text-sm font-extrabold transition-all border ${
                  isAnswered && question.correctAnswer === "False"
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-md scale-102"
                    : isAnswered && selectedOption === "False" && question.correctAnswer !== "False"
                    ? "bg-rose-500 border-rose-500 text-white shadow-sm"
                    : selectedOption === "False"
                    ? "bg-primary-purple border-primary-purple text-white"
                    : "bg-[var(--card-bg)] border-[var(--card-border)] text-slate-700 dark:text-slate-300 hover:border-primary-purple/40"
                }`}
              >
                👎 False
              </button>
            </div>
          )}

          {question.type === "fill" && (
            <form onSubmit={handleFillSubmit} className="flex gap-2">
              <input
                type="text"
                value={fillText}
                onChange={(e) => setFillText(e.target.value)}
                disabled={isAnswered}
                placeholder="Write your answer here..."
                className="flex-1 px-4 py-3 text-sm font-bold bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] rounded-xl outline-none focus:ring-2 focus:ring-primary-purple/20 transition-all select-text"
                id="quiz-fill-input"
              />
              <button
                type="submit"
                disabled={isAnswered || !fillText.trim()}
                className={`px-5 py-3 rounded-xl text-sm font-extrabold text-white transition-all shadow-md ${
                  !fillText.trim() || isAnswered
                    ? "bg-slate-300 dark:bg-slate-800 cursor-not-allowed shadow-none"
                    : "bg-gradient-to-r from-primary-purple to-primary-blue hover:brightness-105 active:scale-95"
                }`}
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Answer key disclosure section */}
      {isAnswered && (
        <div
          className={`p-4 rounded-xl border space-y-2 select-text ${
            isCorrect
              ? "bg-emerald-50/50 border-emerald-200 dark:bg-emerald-950/10 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400"
              : "bg-rose-50/50 border-rose-200 dark:bg-rose-950/10 dark:border-rose-900/30 text-rose-800 dark:text-rose-400"
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-extrabold">
            {isCorrect ? (
              <>
                <Check size={16} />
                Correct Answer! Super Work! 🎉
              </>
            ) : (
              <>
                <X size={16} />
                Oops! Let's check why! Correct answer: {question.correctAnswer} 🧠
              </>
            )}
          </div>
          <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
            {question.explanation}
          </p>
        </div>
      )}

      {/* Hint purchase footer toolbar */}
      <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[var(--card-border)] pt-4 mt-2">
        <div className="flex flex-col gap-1">
          {boughtHint ? (
            <div className="flex items-start gap-1.5 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border border-amber-100/50 dark:border-amber-900/30 p-2.5 rounded-xl max-w-md select-text">
              <Lightbulb size={16} className="shrink-0 text-amber-500 animate-pulse" />
              <p className="text-[11px] font-bold leading-normal">{question.hint}</p>
            </div>
          ) : (
            <button
              onClick={handleHintClick}
              disabled={isAnswered}
              className={`flex items-center justify-center sm:justify-start gap-1 px-3 py-1.5 rounded-xl border border-amber-200 dark:border-amber-900/40 text-[10px] font-extrabold text-amber-700 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/10 hover:bg-amber-100/50 transition-all ${
                isAnswered ? "opacity-40 pointer-events-none" : ""
              }`}
            >
              <Lightbulb size={12} fill="currentColor" className="text-amber-500 animate-pulse" />
              Reveal Hint (Costs 5 XP)
            </button>
          )}
        </div>

        {isAnswered && (
          <button
            onClick={onNext}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all justify-center sm:justify-start"
            id="quiz-next-btn"
          >
            {currentIndex === totalQuestions - 1 ? "Finish Quiz" : "Next Question"}
            <ArrowRight size={14} />
          </button>
        )}
      </footer>
    </div>
  );
}
