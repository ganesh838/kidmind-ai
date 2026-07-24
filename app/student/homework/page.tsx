/**
 * KidMind AI — Student Homework Helper Page
 * Integrates Tesseract.js scanner dropzone, preview panels, and SolutionCard solvers.
 */

"use client";

import React, { useState } from "react";
import { Sparkles, Camera, BookOpen, AlertCircle, FileImage } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";
import UploadZone from "../../../components/homework/UploadZone";
import OCRPreview from "../../../components/homework/OCRPreview";
import SolutionCard from "../../../components/homework/SolutionCard";
import { extractTextFromImage } from "../../../lib/ocr/extract";
import { useStudent } from "../../../lib/hooks/useStudent";

export default function HomeworkPage() {
  const { awardXP, incrementMilestone } = useStudent();
  const [base64File, setBase64File] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [ocrText, setOcrText] = useState("");
  const [solution, setSolution] = useState<string | null>(null);
  
  const [isOcrLoading, setIsOcrLoading] = useState(false);
  const [isSolveLoading, setIsSolveLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Step 1: Image processed from dropzone. Trigger browser-based OCR instantly!
   */
  const handleFileProcessed = async (base64Data: string, name: string) => {
    setBase64File(base64Data);
    setFileName(name);
    setOcrText("");
    setSolution(null);
    setError(null);
    setIsOcrLoading(true);

    try {
      // Call local OCR scanner
      const parsedText = await extractTextFromImage(base64Data);
      setOcrText(parsedText);
    } catch (err: any) {
      console.error(err);
      setError("We encountered an issue scanning the text. You can manually type your homework question in the preview box!");
    } finally {
      setIsOcrLoading(false);
    }
  };

  /**
   * Step 2: Trigger AI router to solve the verified scanned homework text!
   */
  const handleSolveHomework = async (confirmedSubject: string) => {
    if (!ocrText.trim()) return;

    setIsSolveLoading(true);
    setError(null);

    try {
      // Direct call to API chat handler (mock enabled)
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemPrompt: `You are KidMind AI, a warm tutor. Explain this homework question step-by-step using child friendly examples. Include a separate 'HINTS AND CLUES' section at the absolute start before showing the full resolution.`,
          messages: [{ role: "user", content: `Solve this ${confirmedSubject} homework question: ${ocrText}` }],
          subject: confirmedSubject,
          base64Image: base64File || undefined
        })
      });

      if (!response.ok) {
        throw new Error("Failed to connect to KidMind AI solver.");
      }

      const data = await response.json();
      setSolution(data.response);

      // Award homework XP & milestones!
      awardXP(25); // +25 XP homework completion bonus!
      incrementMilestone("homeworkUploadsCount");

    } catch (err: any) {
      console.error(err);
      setError("Oops! 🌟 KidMind AI was unable to solve your homework question. Try verifying the question text and resubmit!");
    } finally {
      setIsSolveLoading(false);
    }
  };

  const handleReset = () => {
    setBase64File(null);
    setFileName("");
    setOcrText("");
    setSolution(null);
    setError(null);
  };

  return (
    <RoleGuard allowedRoles={["student"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl shadow-inner shrink-0 select-none">
              📸
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                OCR Homework Scanner & Solver
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Snap a clear picture of your school worksheet or handwritten notebook, and learn the answers step-by-step!
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-rose-600 bg-rose-50 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/30 p-4 rounded-xl text-xs font-bold animate-headShake">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Step 1: Upload box */}
          {!base64File && (
            <UploadZone onFileProcessed={handleFileProcessed} isLoading={isOcrLoading} />
          )}

          {/* Pulse loader during OCR processes */}
          {isOcrLoading && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-2xl text-center space-y-3">
              <div className="relative inline-flex items-center justify-center">
                <Camera size={36} className="text-primary-purple animate-bounce" />
                <div className="absolute inset-0 w-12 h-12 border-2 border-primary-purple border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                  Scanning your homework worksheet...
                </h4>
                <p className="text-[10px] font-semibold text-slate-400">
                  Tesseract.js OCR is reading handwritten letters!
                </p>
              </div>
            </div>
          )}

          {/* Display preview of image + editable OCR review */}
          {base64File && ocrText && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                
                {/* Visual image card thumbnail */}
                <div className="w-full md:w-1/3 bg-[var(--card-bg)] border border-[var(--card-border)] p-3 rounded-2xl flex flex-col items-center justify-center gap-2 shadow-sm shrink-0">
                  <div className="relative w-full aspect-video md:aspect-square bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      src={base64File}
                      alt="Scanned Homework"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <span className="text-[9px] font-extrabold text-slate-400 truncate max-w-full">
                    📎 {fileName}
                  </span>
                  <button
                    onClick={handleReset}
                    className="text-[10px] font-extrabold text-rose-500 hover:underline select-none"
                  >
                    Remove and upload new
                  </button>
                </div>

                {/* Scanned review panel */}
                <div className="flex-1">
                  <OCRPreview
                    extractedText={ocrText}
                    onTextChange={setOcrText}
                    onAnalyze={handleSolveHomework}
                    isLoading={isSolveLoading}
                  />
                </div>
              </div>

              {/* Solve Loaders */}
              {isSolveLoading && (
                <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-2xl text-center space-y-2.5">
                  <div className="text-3xl animate-bounce">🧙‍♂️</div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                      KidMind AI is composing step-by-step answers...
                    </h4>
                    <p className="text-[10px] font-semibold text-slate-400">
                      Creating hints first to guide your learning!
                    </p>
                  </div>
                </div>
              )}

              {/* Solution Card Answer Key */}
              {solution && (
                <SolutionCard
                  solutionText={solution}
                  subject="Worksheet"
                  difficulty="Medium"
                  estimatedTimeMinutes={5}
                />
              )}
            </div>
          )}
        </main>
      </div>
    </RoleGuard>
  );
}
