/**
 * KidMind AI — Quiz Engine Subpage
 * Binds quiz setup panels, active MCQ cards, and celebration results screens.
 */

"use client";

import React, { useState } from "react";
import { Sparkles, Brain, GraduationCap, ChevronRight, HelpCircle, Layers } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";
import QuizCard from "../../../components/quiz/QuizCard";
import ResultScreen from "../../../components/quiz/ResultScreen";
import { useQuiz } from "../../../lib/hooks/useQuiz";
import { SUBJECTS } from "../../../components/layout/Sidebar";

export default function StudentQuizPage() {
  const {
    status,
    questions,
    currentIndex,
    activeQuestion,
    totalQuestions,
    isAnswered,
    score,
    timeTaken,
    xpEarned,
    hintUnlocked,
    startQuiz,
    submitAnswer,
    buyHint,
    nextQuestion,
    resetQuiz
  } = useQuiz();

  // Setup local configurations states
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [numQuestions, setNumQuestions] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStart = async () => {
    setIsGenerating(true);
    await startQuiz(selectedSubject, selectedDifficulty, numQuestions);
    setIsGenerating(false);
  };

  return (
    <RoleGuard allowedRoles={["student"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950/20 text-primary-purple flex items-center justify-center text-2xl shadow-inner shrink-0 select-none animate-pulse">
              🧠
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                Dynamic AI Quiz Engine
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Generate customized quizzes tailored to your active CBSE grade, explore hints, and level up with bonus XP points!
              </p>
            </div>
          </div>

          {/* Setup Panel */}
          {status === "setup" && (
            <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
              <header className="border-b border-[var(--card-border)] pb-3">
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Sparkles size={16} className="text-primary-purple" />
                  Configure Your Quiz Challenge
                </h3>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Subject selector */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Select Subject</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-4 py-3 text-xs font-bold bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] text-slate-700 dark:text-slate-300 rounded-xl outline-none focus:ring-1 focus:ring-primary-purple"
                  >
                    {SUBJECTS.map((sub) => (
                      <option key={sub.name} value={sub.name}>
                        {sub.emoji} {sub.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Difficulty pills */}
                <div className="flex flex-col gap-1.5 select-none">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Select Difficulty</label>
                  <div className="grid grid-cols-3 gap-1.5 bg-slate-50 dark:bg-slate-900 border border-[var(--card-border)] p-1 rounded-xl">
                    {(["Easy", "Medium", "Hard"] as const).map((diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setSelectedDifficulty(diff)}
                        className={`py-2 rounded-lg text-[10px] font-extrabold capitalize transition-colors ${
                          selectedDifficulty === diff
                            ? "bg-primary-purple text-white shadow-sm"
                            : "text-slate-500 hover:text-primary-purple"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question count */}
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                    <span>Number of Questions</span>
                    <span className="text-primary-purple">{numQuestions} Questions</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={20}
                    step={5}
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(parseInt(e.target.value) || 5)}
                    className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-purple"
                  />
                  <div className="flex justify-between text-[8px] font-extrabold text-slate-400 px-1">
                    <span>5 Qs</span>
                    <span>10 Qs</span>
                    <span>15 Qs</span>
                    <span>20 Qs</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <button
                onClick={handleStart}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-1.5 py-3.5 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all"
                id="quiz-generate-btn"
              >
                <Sparkles size={14} className={isGenerating ? "animate-spin" : "animate-pulse"} />
                {isGenerating ? "Assembling CBSE Questions..." : "Generate AI Quiz Session"}
                <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* Active Quiz card display */}
          {status === "active" && questions.length > 0 && activeQuestion && (
            <QuizCard
              question={activeQuestion}
              currentIndex={currentIndex}
              totalQuestions={totalQuestions}
              isAnswered={isAnswered}
              onSubmit={submitAnswer}
              onNext={nextQuestion}
              onBuyHint={buyHint}
              hintUnlocked={!!hintUnlocked[currentIndex]}
              score={score}
            />
          )}

          {/* Setup / API Questions assembly buffer loader */}
          {status === "active" && questions.length === 0 && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-2xl text-center space-y-3">
              <div className="relative inline-flex items-center justify-center">
                <Brain size={36} className="text-primary-purple animate-bounce" />
                <div className="absolute inset-0 w-12 h-12 border-2 border-primary-purple border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                  Assembling your CBSE curriculum questions...
                </h4>
                <p className="text-[10px] font-semibold text-slate-400 font-sans">
                  Mapping to {selectedSubject} ({selectedDifficulty}) focus parameters.
                </p>
              </div>
            </div>
          )}

          {/* Result compilation screen */}
          {status === "results" && (
            <ResultScreen
              score={score}
              totalQuestions={totalQuestions}
              timeTaken={timeTaken}
              xpEarned={xpEarned}
              subject={selectedSubject}
              difficulty={selectedDifficulty}
              onRetake={resetQuiz}
            />
          )}
        </main>
      </div>
    </RoleGuard>
  );
}
