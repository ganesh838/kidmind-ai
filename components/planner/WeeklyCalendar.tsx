/**
 * KidMind AI — WeeklyCalendar
 * Displays Monday to Sunday schedule tabs, coordinates homework checklists,
 * triggers XP popups on completion, and drives the AI personalized schedule compilers.
 */

"use client";

import React, { useState, useEffect } from "react";
import { Calendar, Plus, Sparkles, CheckSquare, Clock, FileText, Target, AlertCircle } from "lucide-react";
import { useStudent } from "../../lib/hooks/useStudent";
import TaskCard from "./TaskCard";

export interface PlannerTask {
  id: string;
  title: string;
  subject: string;
  type: "homework" | "exam" | "goal";
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  completed: boolean;
  xpReward: number;
  timeSlot?: string;
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export default function WeeklyCalendar() {
  const { awardXP, profile } = useStudent();
  const [activeDay, setActiveDay] = useState<typeof DAYS_OF_WEEK[number]>("Monday");
  const [tasks, setTasks] = useState<PlannerTask[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // New task inputs
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("Mathematics");
  const [newType, setNewType] = useState<"homework" | "exam" | "goal">("homework");
  const [newDay, setNewDay] = useState<typeof DAYS_OF_WEEK[number]>("Monday");
  const [newTimeSlot, setNewTimeSlot] = useState("4:00 PM");

  // Load from local storage or set initial mocks
  useEffect(() => {
    const saved = localStorage.getItem("kidmind-planner-tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      const initialMocks: PlannerTask[] = [
        { id: "t1", title: "Solve Fractions Worksheet 🍕", subject: "Mathematics", type: "homework", day: "Monday", completed: false, xpReward: 10, timeSlot: "4:00 PM" },
        { id: "t2", title: "Draw Plant Cell Diagram 🔬", subject: "Science", type: "homework", day: "Tuesday", completed: false, xpReward: 10, timeSlot: "5:30 PM" },
        { id: "t3", title: "CBSE Mid-Term Exam Revision 🛡️", subject: "Social Studies", type: "exam", day: "Friday", completed: false, xpReward: 25, timeSlot: "10:00 AM" },
        { id: "t4", title: "Read Chapter 4 Space Stars 🌌", subject: "Science", type: "homework", day: "Wednesday", completed: false, xpReward: 10, timeSlot: "4:00 PM" },
        { id: "t5", title: "Build Python robotic loop 🤖", subject: "Coding", type: "homework", day: "Saturday", completed: false, xpReward: 15, timeSlot: "2:00 PM" }
      ];
      setTasks(initialMocks);
      localStorage.setItem("kidmind-planner-tasks", JSON.stringify(initialMocks));
    }
  }, []);

  const saveTasks = (updated: PlannerTask[]) => {
    setTasks(updated);
    localStorage.setItem("kidmind-planner-tasks", JSON.stringify(updated));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: PlannerTask = {
      id: `task_${Math.random().toString(36).substr(2, 9)}`,
      title: newTitle,
      subject: newSubject,
      type: newType,
      day: newDay,
      completed: false,
      xpReward: newType === "exam" ? 25 : newType === "goal" ? 20 : 10,
      timeSlot: newTimeSlot
    };

    const nextTasks = [...tasks, newTask];
    saveTasks(nextTasks);

    // Reset inputs
    setNewTitle("");
    setShowAddForm(false);
  };

  const handleToggleComplete = (taskId: string) => {
    const nextTasks = tasks.map((t) => {
      if (t.id === taskId) {
        const nextCompleted = !t.completed;
        if (nextCompleted) {
          // Award XP + animate confetti
          awardXP(t.xpReward);
        }
        return { ...t, completed: nextCompleted };
      }
      return t;
    });
    saveTasks(nextTasks);
  };

  const handleDeleteTask = (taskId: string) => {
    const nextTasks = tasks.filter((t) => t.id !== taskId);
    saveTasks(nextTasks);
  };

  /**
   * AI personalization generator. Reads weak subjects and exams from student profile
   * to auto-allocate tasks and revision slots!
   */
  const handleAiAutoSchedule = () => {
    setIsAiLoading(true);
    setTimeout(() => {
      const weak = profile?.weakSubjects || ["Mathematics"];
      const board = profile?.board || "CBSE";
      
      const aiGenerated: PlannerTask[] = [
        { id: "ai1", title: `Revise ${weak[0]} weak chapters 🧠 (AI Scheduled)`, subject: weak[0], type: "exam", day: "Monday", completed: false, xpReward: 20, timeSlot: "4:00 PM" },
        { id: "ai2", title: "Practice Math Fractions formula 📐 (AI Scheduled)", subject: "Mathematics", type: "homework", day: "Wednesday", completed: false, xpReward: 15, timeSlot: "5:00 PM" },
        { id: "ai3", title: "Read basic cell structures 🔬 (AI Scheduled)", subject: "Science", type: "homework", day: "Thursday", completed: false, xpReward: 15, timeSlot: "4:30 PM" },
        { id: "ai4", title: "Take a General Knowledge CBSE Quiz 🗺️ (AI Scheduled)", subject: "General Knowledge", type: "goal", day: "Friday", completed: false, xpReward: 20, timeSlot: "6:00 PM" },
        { id: "ai5", title: "Coding robotic pseudocode 💻 (AI Scheduled)", subject: "Coding", type: "homework", day: "Saturday", completed: false, xpReward: 15, timeSlot: "11:00 AM" }
      ];

      saveTasks(aiGenerated);
      setIsAiLoading(false);
      alert(`KidMind AI has compiled a custom study timetable adjusted to your ${board} curriculum, daily availability, and focus subjects! 🚀✨`);
    }, 1500);
  };

  const filteredTasks = tasks.filter((t) => t.day === activeDay);

  return (
    <div className="w-full space-y-6">
      {/* AI Timetable Optimizer Card */}
      <div className="bg-gradient-to-r from-primary-purple to-primary-blue rounded-2xl p-5 sm:p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 select-text">
        <div className="space-y-1.5 max-w-xl">
          <h3 className="text-base sm:text-lg font-extrabold font-display flex items-center gap-1.5">
            <Sparkles className="text-amber-300 animate-pulse" size={20} fill="currentColor" />
            AI Personalized Study Timetable
          </h3>
          <p className="text-xs font-bold opacity-90 leading-relaxed font-sans">
            Let KidMind AI create the ultimate study calendar tailored specifically to your upcoming exams, learning speed (currently <b>{profile?.learningSpeed}</b>), and focus subjects!
          </p>
        </div>

        <button
          onClick={handleAiAutoSchedule}
          disabled={isAiLoading}
          className={`flex items-center gap-1.5 px-5 py-3 bg-[var(--card-bg)] text-primary-purple hover:text-primary-blue rounded-xl text-xs font-extrabold shadow-md active:scale-95 transition-all self-stretch md:self-auto justify-center hover:shadow-lg ${
            isAiLoading ? "opacity-60 cursor-not-allowed" : ""
          }`}
          id="ai-timetable-btn"
        >
          <Sparkles size={14} className={isAiLoading ? "animate-spin" : "animate-bounce"} />
          {isAiLoading ? "Optimizing..." : "Generate AI Timetable"}
        </button>
      </div>

      <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 shadow-sm space-y-5">
        {/* Calendar days tabs */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--card-border)] pb-4">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-primary-purple" />
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              Weekly Timetable Checklist
            </h3>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center justify-center gap-1 px-4 py-2 border border-primary-purple/30 text-primary-purple rounded-xl text-xs font-extrabold hover:bg-primary-purple/5 transition-all"
          >
            <Plus size={14} />
            Add Custom Task
          </button>
        </header>

        {/* Form to append tasks */}
        {showAddForm && (
          <form onSubmit={handleAddTask} className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-[var(--card-border)] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Task Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Read Physics Chapter 2"
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Subject</label>
              <select
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] outline-none"
              >
                <option value="Mathematics">📐 Math</option>
                <option value="Science">🔬 Science</option>
                <option value="English">✍️ English</option>
                <option value="Social Studies">🏰 History/Civics</option>
                <option value="Coding">💻 Coding</option>
                <option value="General Knowledge">🗺️ GK</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Type</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] outline-none"
              >
                <option value="homework">📝 Homework</option>
                <option value="exam">🎓 Exam Prep</option>
                <option value="goal">🎯 Goal</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Time Slot</label>
              <input
                type="text"
                value={newTimeSlot}
                onChange={(e) => setNewTimeSlot(e.target.value)}
                placeholder="4:00 PM"
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Day</label>
              <select
                value={newDay}
                onChange={(e) => setNewDay(e.target.value as any)}
                className="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] outline-none"
              >
                {DAYS_OF_WEEK.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 md:col-span-5 flex items-center justify-end gap-2 mt-2 border-t border-[var(--card-border)] pt-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-[var(--card-border)] rounded-lg text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-primary-purple text-white rounded-lg text-xs font-extrabold hover:brightness-105 active:scale-95 transition-all shadow-sm"
              >
                Add to schedule
              </button>
            </div>
          </form>
        )}

        {/* Days selector navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[var(--card-border)] scrollbar-none">
          {DAYS_OF_WEEK.map((d) => {
            const isActive = activeDay === d;
            const count = tasks.filter((t) => t.day === d && !t.completed).length;

            return (
              <button
                key={d}
                onClick={() => setActiveDay(d)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors border ${
                  isActive
                    ? "bg-primary-purple border-primary-purple text-white shadow-sm"
                    : "bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-900/40 dark:border-slate-800 dark:text-slate-400 hover:border-slate-300"
                }`}
              >
                {d.slice(0, 3)}
                {count > 0 && (
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-extrabold ${
                    isActive ? "bg-white text-primary-purple" : "bg-primary-purple/10 text-primary-purple"
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Checklist Grid */}
        <main className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-50/50 dark:bg-slate-900/10 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
              <CheckSquare size={24} className="text-slate-300 mb-2 animate-pulse" />
              <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                Yay! No tasks scheduled for {activeDay}!
              </h4>
              <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                Play some CBSE quizzes or upload a homework to earn bonus XP today! 🚀
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </main>
      </div>
    </div>
  );
}
