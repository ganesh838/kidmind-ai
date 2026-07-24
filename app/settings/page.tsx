/**
 * KidMind AI — Profile & Platform Settings Page
 * Coordinates profile edits, board modifications, learning speed preferences,
 * multi-lingual selections, and data exports.
 */

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings, Save, Sparkles, Languages, ArrowLeft, ShieldCheck, Download, Trash } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import { useStudent } from "../../lib/hooks/useStudent";
import { useAuthStore } from "../../store/authStore";

const LANGUAGES = ["English", "Hindi", "Telugu", "Tamil", "Kannada", "Marathi", "Bengali"];

export default function SettingsPage() {
  const router = useRouter();
  const { profile, updateProfile } = useStudent();
  const { user } = useAuthStore();

  const [name, setName] = useState(user?.name || "Explorer");
  const [grade, setGrade] = useState(profile?.grade || "6");
  const [board, setBoard] = useState(profile?.board || "CBSE");
  const [lang, setLang] = useState(profile?.preferredLanguage || "English");
  const [speed, setSpeed] = useState(profile?.learningSpeed || "medium");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (profile) {
      updateProfile({
        grade,
        board,
        preferredLanguage: lang,
        learningSpeed: speed
      });
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ user, profile }));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `kidmind-my-data-${name.toLowerCase()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you absolutely sure you want to delete your KidMind AI account? This action is permanent and all your Streaks, XP, and badges will be lost forever! 😢")) {
      alert("Account deletion simulated successfully. Back to Landing Page!");
      router.push("/");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
        {/* Header */}
        <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
          <div className="w-12 h-12 bg-sky-50 dark:bg-sky-950/20 text-primary-blue flex items-center justify-center text-2xl shadow-inner shrink-0 select-none">
            ⚙️
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
              Platform & Profile Settings
            </h1>
            <p className="text-xs font-semibold text-slate-400">
              Configure your curriculum board, preferred tutor languages, learning speeds, and safety controls.
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="px-1 select-none">
          <Link
            href={user?.role === "student" ? "/student/dashboard" : `/${user?.role}/dashboard`}
            className="flex items-center gap-1 text-xs font-bold text-primary-purple hover:underline"
          >
            <ArrowLeft size={14} /> Back to Dashboard
          </Link>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Main profile settings */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 sm:p-6 rounded-2xl shadow-sm space-y-5">
            <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-1.5 select-none">
              <Sparkles size={16} className="text-primary-purple" />
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                School & Tutor Configuration
              </h3>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Board */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Board Syllabus</label>
                <select
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                  className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none"
                >
                  <option value="CBSE">CBSE (Central Board)</option>
                  <option value="ICSE">ICSE</option>
                  <option value="IB">IB Curriculum</option>
                  <option value="IGCSE">IGCSE</option>
                  <option value="State Board">State Board (India)</option>
                </select>
              </div>

              {/* Grade */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">School Grade</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none"
                >
                  {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                    <option key={g} value={g.toString()}>
                      Grade {g}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                  <Languages size={12} /> Preferred Language
                </label>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              {/* Speed select */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Tutor Speed</label>
                <select
                  value={speed}
                  onChange={(e) => setSpeed(e.target.value as any)}
                  className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none"
                >
                  <option value="slow">Slow & Simplified</option>
                  <option value="medium">Medium Adapt (Default)</option>
                  <option value="fast">Advanced & Accelerated</option>
                </select>
              </div>
            </div>

            {saved && (
              <span className="block text-[10px] font-extrabold text-emerald-500 text-center">
                Settings saved successfully! 🌟🚀
              </span>
            )}

            <footer className="flex justify-end pt-2 select-none">
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-primary-purple to-primary-blue text-white rounded-xl text-xs font-extrabold shadow-md hover:brightness-105 active:scale-95 transition-all"
                id="settings-save-btn"
              >
                <Save size={14} />
                Save Profile Parameters
              </button>
            </footer>
          </div>
        </form>

        {/* Data administration panels */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
          <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-1.5 select-none">
            <ShieldCheck size={16} className="text-primary-blue" />
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              Data & Privacy Administration
            </h3>
          </header>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left select-none">
            <div>
              <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                Export my KidMind Profile data
              </h4>
              <p className="text-[10px] font-semibold text-slate-400">
                Download a copy of all your earned XP, streaks, and badge logs as JSON.
              </p>
            </div>
            <button
              onClick={handleExportData}
              className="flex items-center gap-1 px-4 py-2 border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-300 transition-colors w-full sm:w-auto justify-center"
            >
              <Download size={14} /> Export JSON
            </button>
          </div>

          <div className="border-t border-[var(--card-border)] pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left select-none">
            <div>
              <h4 className="text-xs font-extrabold text-rose-500">Delete Account permanently</h4>
              <p className="text-[10px] font-semibold text-slate-400">
                All streaks, completed quizzes, and dashboard XP details will be erased permanently.
              </p>
            </div>
            <button
              onClick={handleDeleteAccount}
              className="flex items-center gap-1 px-4 py-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 rounded-xl text-xs font-extrabold hover:bg-rose-100 transition-colors w-full sm:w-auto justify-center"
            >
              <Trash size={14} /> Delete Profile
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
