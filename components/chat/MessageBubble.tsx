/**
 * KidMind AI — Chat Message Bubble
 * Visual, clean styling for user and assistant message blocks.
 * Integrates Web Speech speaker button, bookmarking, text copying, and custom markdown paragraph renders.
 */

"use client";

import React, { useState } from "react";
import { Copy, Check, Bookmark, BookmarkCheck, Volume2, Share2, Sparkles } from "lucide-react";
import { ChatMessage } from "../../store/chatStore";

interface MessageBubbleProps {
  message: ChatMessage;
  onBookmarkToggle: (id: string) => void;
  onSpeak: (text: string) => void;
}

export default function MessageBubble({ message, onBookmarkToggle, onSpeak }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `KidMind AI - ${message.subject} explanation`,
        text: message.content
      }).catch(console.error);
    } else {
      handleCopy();
      alert("Explanation copied to clipboard! Share it with your friends or classmates! 🚀");
    }
  };

  // Basic custom renderer to cleanly support markdown highlights, equations, bold, lists, and emojis for kids
  const renderFormattedContent = (content: string) => {
    return content.split("\n").map((line, idx) => {
      // Math equations display
      if (line.trim().startsWith("$$") || line.trim().startsWith("\\[")) {
        const formula = line.replace(/\$\$|\\\[|\\\]/g, "").trim();
        return (
          <div key={idx} className="my-2 p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl overflow-x-auto text-center font-mono text-sm text-sky-600 dark:text-sky-400 font-extrabold border border-[var(--card-border)]">
            {formula}
          </div>
        );
      }

      // Title/Headers
      if (line.startsWith("### ")) {
        return (
          <h4 key={idx} className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-2 mb-1">
            {line.slice(4)}
          </h4>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h3 key={idx} className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-3 mb-1.5 font-display">
            {line.slice(3)}
          </h3>
        );
      }
      if (line.startsWith("# ")) {
        return (
          <h2 key={idx} className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-4 mb-2 font-display">
            {line.slice(2)}
          </h2>
        );
      }

      // Bullet items
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const cleanItem = line.trim().slice(2);
        return (
          <li key={idx} className="ml-4 list-disc text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-1">
            {replaceMarkdownStyles(cleanItem)}
          </li>
        );
      }

      // Standard text line
      return (
        <p key={idx} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-2">
          {replaceMarkdownStyles(line)}
        </p>
      );
    });
  };

  // Replaces **bold** with beautiful inline bold tags
  const replaceMarkdownStyles = (text: string) => {
    const boldRegex = /\*\*(.*?)\*\*/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = boldRegex.exec(text)) !== null) {
      // Add plain text before match
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      // Add bold match
      parts.push(
        <strong key={match.index} className="font-extrabold text-slate-900 dark:text-white">
          {match[1]}
        </strong>
      );
      lastIndex = boldRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <div
      className={`flex items-start gap-2.5 max-w-[85%] ${
        isUser ? "self-end ml-auto flex-row-reverse" : "self-start mr-auto"
      }`}
    >
      {/* Avatar icon bubble */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0 select-none ${
          isUser
            ? "bg-primary-purple text-white"
            : "bg-gradient-to-tr from-primary-blue to-primary-purple text-white"
        }`}
      >
        {isUser ? "🧒" : "🤖"}
      </div>

      <div className="flex flex-col gap-1 w-full">
        {/* Message main bubble */}
        <div
          className={`px-4 py-3.5 rounded-2xl border ${
            isUser
              ? "bg-primary-purple border-primary-purple text-white rounded-tr-sm"
              : "bg-[var(--card-bg)] border-[var(--card-border)] text-slate-800 dark:text-slate-200 rounded-tl-sm shadow-sm"
          }`}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed">{message.content}</p>
          ) : (
            <div className="prose max-w-none">{renderFormattedContent(message.content)}</div>
          )}
        </div>

        {/* Small model indicators + utilities toolbar under bubble */}
        {!isUser && (
          <div className="flex items-center justify-between px-1 mt-0.5 text-[10px] font-bold text-slate-400">
            {/* Model tag */}
            <span className="flex items-center gap-1">
              <Sparkles size={10} className="text-sky-500" />
              Taught by {message.model}
            </span>

            {/* Utility buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                title="Copy response text"
                className="hover:text-primary-purple p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              >
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
              </button>
              
              <button
                onClick={() => onBookmarkToggle(message.id)}
                title="Bookmark this explanation"
                className="hover:text-primary-purple p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              >
                {message.bookmarked ? (
                  <BookmarkCheck size={12} className="text-primary-purple" />
                ) : (
                  <Bookmark size={12} />
                )}
              </button>
              
              <button
                onClick={() => onSpeak(message.content)}
                title="Speak text aloud"
                className="hover:text-primary-purple p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              >
                <Volume2 size={12} />
              </button>
              
              <button
                onClick={handleShare}
                title="Share this explanation"
                className="hover:text-primary-purple p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              >
                <Share2 size={12} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
