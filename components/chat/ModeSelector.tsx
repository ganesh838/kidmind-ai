/**
 * KidMind AI — Chat Mode Selector
 * Displays playful tabs/pills for learning modes, helping students switch between Story, Hint, Quiz or standard explanations.
 */

"use client";

import React from "react";
import { LEARNING_MODES } from "../../lib/ai/prompts";
import { useChatStore } from "../../store/chatStore";

export default function ModeSelector() {
  const activeMode = useChatStore((state) => state.activeMode);
  const setActiveMode = useChatStore((state) => state.setActiveMode);

  return (
    <div className="w-full flex flex-col gap-2">
      <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider px-1">
        Learning Mode
      </h3>
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {Object.values(LEARNING_MODES).map((mode) => {
          const isActive = activeMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                isActive
                  ? "bg-primary-purple border-primary-purple text-white shadow-sm scale-105"
                  : "bg-[var(--card-bg)] border-[var(--card-border)] text-slate-600 dark:text-slate-400 hover:border-primary-purple/40"
              }`}
              title={mode.description}
            >
              <span>{mode.emoji}</span>
              <span>{mode.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
