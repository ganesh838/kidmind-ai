/**
 * KidMind AI — Teacher Dashboard Page
 * Connects class management grids, assignment worksheets, and average grade charts.
 * Features bulletin boards, student activity analytics, and custom quiz builder forms.
 */

"use client";

import React, { useState } from "react";
import { Sparkles, GraduationCap, Users, FileText, Send, Plus, BarChart3, AlertCircle } from "lucide-react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";

export default function TeacherDashboard() {
  const [classes, setClasses] = useState([
    { id: "c1", name: "CBSE Grade 6 - Mathematics 📐", studentsCount: 18, code: "MATH-6-CBSE" },
    { id: "c2", name: "CBSE Grade 7 - General Science 🔬", studentsCount: 22, code: "SCI-7-CBSE" }
  ]);

  const [announcements, setAnnouncements] = useState([
    { id: "a1", text: "Fractions worksheets due this Friday at 4 PM! 🍕", date: "Today" },
    { id: "a2", text: "Revision Quiz on cell structures is now active! 🧬", date: "Yesterday" }
  ]);

  const [newClassName, setNewClassName] = useState("");
  const [showAddClass, setShowAddClass] = useState(false);
  const [announcementText, setAnnouncementText] = useState("");

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    const newClass = {
      id: `class_${Math.random().toString(36).substr(2, 9)}`,
      name: newClassName,
      studentsCount: 0,
      code: `${newClassName.slice(0, 4).toUpperCase()}-${Math.floor(randomInRange(100, 999))}`
    };

    setClasses([...classes, newClass]);
    setNewClassName("");
    setShowAddClass(false);
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;

    const newAnn = {
      id: `ann_${Math.random().toString(36).substr(2, 9)}`,
      text: announcementText,
      date: "Just now"
    };

    setAnnouncements([newAnn, ...announcements]);
    setAnnouncementText("");
  };

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  return (
    <RoleGuard allowedRoles={["teacher"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen pb-12">
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 w-full space-y-6 select-text">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm">
            <div className="w-12 h-12 bg-sky-50 dark:bg-sky-950/20 text-primary-blue flex items-center justify-center text-2xl shadow-inner shrink-0 select-none">
              👩‍🏫
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-display">
                Teacher's Classroom Management
              </h1>
              <p className="text-xs font-semibold text-slate-400">
                Monitor student subject scores, assign AI homework worksheets, broadcast bulletins, and review average performance analytics.
              </p>
            </div>
          </div>

          {/* Grid of classes */}
          <div className="space-y-3">
            <header className="flex items-center justify-between border-b border-[var(--card-border)] pb-2 select-none">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap size={16} /> Virtual Classrooms ({classes.length})
              </span>
              <button
                onClick={() => setShowAddClass(!showAddClass)}
                className="flex items-center gap-1 px-3.5 py-1.5 border border-primary-purple/30 text-primary-purple rounded-xl text-xs font-extrabold hover:bg-primary-purple/5 transition-all"
              >
                <Plus size={12} /> Add Class
              </button>
            </header>

            {showAddClass && (
              <form onSubmit={handleCreateClass} className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-[var(--card-border)] flex gap-2">
                <input
                  type="text"
                  required
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="e.g. CBSE Grade 8 - English Grammar"
                  className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] outline-none"
                  id="teacher-classname-input"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-purple text-white rounded-lg text-xs font-extrabold hover:brightness-105 transition-all"
                >
                  Create
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {classes.map((cls) => (
                <div key={cls.id} className="bg-[var(--card-bg)] border border-[var(--card-border)] p-4 rounded-2xl flex flex-col justify-between gap-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="space-y-1">
                    <span className="block text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      {cls.name}
                    </span>
                    <span className="block text-[9px] font-bold text-slate-400">
                      Invite Code: <b>{cls.code}</b>
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--card-border)] pt-2.5 text-[10px] font-extrabold text-slate-500">
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {cls.studentsCount} Students Active
                    </span>
                    <button className="text-primary-purple hover:underline">
                      Roster Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bulletin/Notice Board & Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Notices post */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2">
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Bulletin & Notice Board
                </h3>
              </header>

              <form onSubmit={handlePostAnnouncement} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="Post new notice to classrooms..."
                  className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-slate-50 dark:bg-slate-900 outline-none select-text"
                  id="teacher-announcement-input"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-primary-purple text-white rounded-lg hover:brightness-105 active:scale-95 transition-all"
                >
                  <Send size={14} />
                </button>
              </form>

              <div className="space-y-2.5">
                {announcements.map((ann) => (
                  <div key={ann.id} className="p-3 border border-[var(--card-border)] rounded-xl flex items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900/10">
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      📢 {ann.text}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 shrink-0">
                      {ann.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Average Class performance chart */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-2xl shadow-sm space-y-4">
              <header className="border-b border-[var(--card-border)] pb-2 flex items-center gap-2">
                <BarChart3 size={16} className="text-primary-purple" />
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                  Classroom Average Performance
                </h3>
              </header>

              <div className="space-y-3 font-sans">
                {/* Math */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                    <span>Mathematics 📐</span>
                    <span>72% Avg Accuracy</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500" style={{ width: "72%" }}></div>
                  </div>
                </div>

                {/* Science */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                    <span>Science 🔬</span>
                    <span>68% Avg Accuracy</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: "68%" }}></div>
                  </div>
                </div>

                {/* Coding */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500">
                    <span>Coding 💻</span>
                    <span>88% Avg Accuracy</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500" style={{ width: "88%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}
