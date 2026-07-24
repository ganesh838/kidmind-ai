/**
 * KidMind AI — Homework OCRPreview
 * Renders the scanned OCR text blocks inside an editable textarea, letting students
 * correct handwriting scanning errors before submitting to the AI routing layers.
 */

"use client";

import React, { useState } from "react";
import { Edit2, Sparkles, BookOpen, Layers } from "lucide-react";
import { SUBJECTS } from "../layout/Sidebar";

interface OCRPreviewProps {
  extractedText: string;
  onTextChange: (text: string) => void;
  onAnalyze: (selectedSubject: string) => void;
  isLoading: boolean;
}

export default function OCRPreview({ extractedText, onTextChange, onAnalyze, isLoading }: OCRPreviewProps) {
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");
  const [isEditing, setIsEditing] = useState(false);

  // Attempt simple subject auto-detection on extractedText
  React.useEffect(() => {
    const text = extractedText.toLowerCase();
    if (text.includes("molecule") || text.includes("cell") || text.includes("plant") || text.includes("force")) {
      setSelectedSubject("Science");
    } else if (text.includes("equation") || text.includes("fraction") || text.includes("x +") || text.includes("solve for")) {
      setSelectedSubject("Mathematics");
    } else if (text.includes("noun") || text.includes("verb") || text.includes("sentence") || text.includes("pronoun")) {
      setSelectedSubject("English");
    } else if (text.includes("dynasty") || text.includes("king") || text.includes("river") || text.includes("map")) {
      setSelectedSubject("Social Studies");
    } else if (text.includes("loop") || text.includes("python") || text.includes("variable")) {
      setSelectedSubject("Coding");
    }
  }, [extractedText]);

  return (
    <div className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm space-y-4">
      <header className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
        <div className="flex flex-col">
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Sparkles size={16} className="text-primary-purple" />
            1. Extracted Text Review
          </h3>
          <p className="text-[10px] font-semibold text-slate-400">
            Edit text below if OCR missed any handwritten letters.
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
            isEditing
              ? "bg-primary-purple text-white"
              : "border border-[var(--card-border)] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          }`}
        >
          <Edit2 size={12} />
          {isEditing ? "Save Edits" : "Edit Text"}
        </button>
      </header>

      {/* Editable OCR text block */}
      <div className="relative">
        <textarea
          value={extractedText}
          onChange={(e) => onTextChange(e.target.value)}
          disabled={!isEditing || isLoading}
          className={`w-full min-h-[120px] max-h-[220px] p-3 text-sm rounded-xl border outline-none font-semibold transition-all select-text ${
            isEditing
              ? "border-primary-purple bg-slate-50 dark:bg-slate-900 ring-2 ring-primary-purple/10"
              : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/10 text-slate-500 cursor-not-allowed"
          }`}
          placeholder="No text scanned yet. Paste or write your question here..."
        />
      </div>

      {/* Select Subject manually */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[var(--card-border)] pt-4">
        <div className="flex items-center gap-2">
          <BookOpen size={16} className="text-slate-400" />
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
            Confirm Subject:
          </span>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            disabled={isLoading}
            className="text-xs font-bold bg-slate-100 dark:bg-slate-800 border border-[var(--card-border)] text-slate-700 dark:text-slate-300 rounded-xl px-2.5 py-1.5 outline-none focus:ring-1 focus:ring-primary-purple"
          >
            {SUBJECTS.map((sub) => (
              <option key={sub.name} value={sub.name}>
                {sub.emoji} {sub.name}
              </option>
            ))}
          </select>
        </div>

        {/* Action button */}
        <button
          onClick={() => onAnalyze(selectedSubject)}
          disabled={isLoading || !extractedText.trim()}
          className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-primary-purple to-primary-blue shadow-md hover:brightness-105 active:scale-95 transition-all w-full sm:w-auto justify-center ${
            isLoading || !extractedText.trim() ? "pointer-events-none opacity-50" : ""
          }`}
          id="ocr-analyze-btn"
        >
          <Sparkles size={14} className="animate-pulse" />
          Solve Worksheet with AI
        </button>
      </div>
    </div>
  );
}
