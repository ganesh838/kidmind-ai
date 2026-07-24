/**
 * KidMind AI — Homework UploadZone
 * Drag and drop or browse attachment panels. Converts images to Base64 strings.
 */

"use client";

import React, { useState, useCallback } from "react";
import { UploadCloud, FileImage, AlertCircle, Sparkles } from "lucide-react";

interface UploadZoneProps {
  onFileProcessed: (base64Data: string, fileName: string) => void;
  isLoading: boolean;
}

export default function UploadZone({ onFileProcessed, isLoading }: UploadZoneProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback((file: File) => {
    setError(null);

    // Validate type (JPG, PNG, HEIC, PDF)
    const validTypes = ["image/jpeg", "image/png", "image/heic", "application/pdf"];
    if (!validTypes.includes(file.type) && !file.name.endsWith(".heic")) {
      setError("Please upload an image file (JPG, PNG, HEIC) or a PDF worksheet! 📁");
      return;
    }

    // Validate size (max 8MB)
    if (file.size > 8 * 1024 * 1024) {
      setError("This file is a bit too large! Please choose a file smaller than 8MB. 🦫");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onFileProcessed(reader.result, file.name);
      } else {
        setError("Oops! There was a problem reading the worksheet. Try another picture!");
      }
    };
    reader.onerror = () => {
      setError("Failed to read the selected file. Let's try again!");
    };

    reader.readAsDataURL(file);
  }, [onFileProcessed]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full flex flex-col gap-3">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`w-full min-h-[220px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer relative group ${
          dragActive
            ? "border-primary-purple bg-primary-purple/5"
            : "border-slate-300 dark:border-slate-700 hover:border-primary-blue hover:bg-slate-50 dark:hover:bg-slate-900/30"
        } ${isLoading ? "pointer-events-none opacity-60" : ""}`}
      >
        <input
          type="file"
          id="homework-file-picker"
          className="hidden"
          accept=".jpg,.jpeg,.png,.heic,.pdf"
          onChange={handleChange}
          disabled={isLoading}
        />
        <label
          htmlFor="homework-file-picker"
          className="absolute inset-0 w-full h-full cursor-pointer"
        />

        <div className="flex flex-col items-center gap-3 select-none">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-100 to-purple-100 dark:from-sky-950/40 dark:to-purple-950/40 text-primary-purple flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <UploadCloud size={28} className="text-primary-purple" />
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-extrabold text-slate-700 dark:text-slate-300">
              Drag & Drop homework worksheet here
            </h3>
            <p className="text-[11px] font-semibold text-slate-400">
              or click to browse your files (JPG, PNG, HEIC, PDF)
            </p>
          </div>
          
          <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/30 px-3 py-1 rounded-full text-[10px] font-extrabold mt-1">
            <Sparkles size={12} fill="currentColor" />
            AI reads notebook scans instantly!
          </div>
        </div>
      </div>

      {/* Error display */}
      {error && (
        <div className="flex items-center gap-2 text-rose-600 bg-rose-50 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/30 p-3 rounded-xl text-xs font-bold animate-headShake">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
