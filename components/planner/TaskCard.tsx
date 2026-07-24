/**
 * KidMind AI — Planner TaskCard
 * Displays individual checklist items, time slot details, and custom subject tags.
 */

"use client";

import React from "react";
import { CheckSquare, Square, Trash2, Clock, Award, Star, Trophy } from "lucide-react";
import { PlannerTask } from "./WeeklyCalendar";
import { SUBJECTS } from "../layout/Sidebar";

interface TaskCardProps {
  task: PlannerTask;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggleComplete, onDelete }: TaskCardProps) {
  // Find subject visual parameters
  const subjectMeta = SUBJECTS.find((s) => s.name === task.subject) || {
    emoji: "📚",
    color: "text-slate-600",
    bgColor: "bg-slate-50"
  };

  const getTaskIcon = () => {
    switch (task.type) {
      case "exam":
        return "🎓";
      case "goal":
        return "🎯";
      default:
        return "📝";
    }
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all ${
        task.completed
          ? "bg-slate-50/50 border-slate-200 dark:bg-slate-900/10 dark:border-slate-800 opacity-60"
          : "bg-[var(--card-bg)] border-[var(--card-border)] hover:shadow-sm"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Completion Checkbox */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`shrink-0 transition-transform active:scale-90 ${
            task.completed ? "text-emerald-500" : "text-slate-400 hover:text-primary-purple"
          }`}
        >
          {task.completed ? (
            <CheckSquare size={20} fill="currentColor" className="text-emerald-500 bg-white dark:bg-slate-900 rounded" />
          ) : (
            <Square size={20} />
          )}
        </button>

        {/* Task Details */}
        <div className="space-y-1 min-w-0">
          <span
            className={`block text-xs font-extrabold select-text truncate ${
              task.completed ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-200"
            }`}
          >
            {getTaskIcon()} {task.title}
          </span>
          
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
            {/* Subject pill */}
            <span className={`${subjectMeta.color} ${subjectMeta.bgColor} px-2 py-0.5 rounded-md`}>
              {subjectMeta.emoji} {task.subject}
            </span>

            {/* Time Slot */}
            {task.timeSlot && (
              <span className="flex items-center gap-0.5">
                <Clock size={12} />
                {task.timeSlot}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Rewards and Actions */}
      <div className="flex items-center gap-3 shrink-0 select-none">
        {/* XP Badge */}
        <span className={`flex items-center gap-0.5 px-2 py-1 rounded-lg text-[9px] font-extrabold border ${
          task.completed
            ? "bg-slate-100 border-slate-200 text-slate-400 dark:bg-slate-900 dark:border-slate-800"
            : "bg-orange-50 border-orange-200 text-orange-600 dark:bg-orange-950/20 dark:border-orange-900/30 dark:text-orange-400"
        }`}>
          <Trophy size={10} fill="currentColor" />
          +{task.xpReward} XP
        </span>

        {/* Delete button */}
        <button
          onClick={() => onDelete(task.id)}
          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
