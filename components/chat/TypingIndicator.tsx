/**
 * KidMind AI — Typing Indicator
 * Playful, bouncy thinking bubbles representing the active AI thinking state.
 */

"use client";

import React from "react";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5 max-w-[85%] self-start mr-auto">
      {/* AI Avatar */}
      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-blue to-primary-purple flex items-center justify-center text-lg shadow-sm">
        🤖
      </div>
      
      {/* Typing Bubble */}
      <div className="flex flex-col gap-1">
        <div className="bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-primary-purple/70 animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 rounded-full bg-primary-purple/70 animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 rounded-full bg-primary-purple/70 animate-bounce"></div>
        </div>
        <span className="text-[10px] font-bold text-slate-400 px-1">
          KidMind AI is thinking...
        </span>
      </div>
    </div>
  );
}
