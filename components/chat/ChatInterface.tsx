/**
 * KidMind AI — ChatInterface Parent Component
 * Orchestrates full-screen chat sidebar routing, mode selection, speech recognition,
 * rapid suggestion chips, auto-scrolling, and OCR trigger bindings.
 */

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Send, Mic, MicOff, Image, VolumeX, Trash2, ArrowDownCircle, Sparkles } from "lucide-react";
import Sidebar from "../layout/Sidebar";
import ModeSelector from "./ModeSelector";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { useChat } from "../../lib/hooks/useChat";
import { useStudentStore } from "../../store/studentStore";

// Interactive quick suggestion chips compiled per subject area
const SUGGESTION_CHIPS: Record<string, string[]> = {
  Mathematics: ["Equivalent Fractions 🍕", "Solve 3x - 5 = 10 📐", "Monomial versus Binomial 📚", "Algebra mystery x 🕵️‍♂️"],
  Science: ["What is Photosynthesis? 🥬", "Powerhouse of the Cell 🔬", "Why does Sound stop in space? 🌌", "Chlorophyll Chef 👨‍🍳"],
  English: ["What is a Noun? 🦁", "Identify Verbs & Adjectives 🏃‍♂️", "Relative Pronoun tricks ✍️", "Story about an astronaut 🚀"],
  "Social Studies": ["Chandragupta Maurya History 🏰", "World's Longest River 🗺️", "Ashoka the Great story 🛡️", "Why is the Nile famous? 🇪🇬"],
  Coding: ["Explain python loops 🤖", "What is an algorithm? 💻", "Clapping robot command 👏", "Coding recipes 🧑‍💻"],
  "General Knowledge": ["Diwali Festival of Lights 🪔", "Adult bones count 💀", "Amazing space facts 🌌", "Capital of India 🇮🇳"]
};

export default function ChatInterface() {
  const {
    currentChats,
    activeSubject,
    activeMode,
    isLoading,
    sendMessage,
    clearHistory,
    toggleBookmark,
    speakText,
    stopSpeech
  } = useChat();

  const profile = useStudentStore((state) => state.profile);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechActive, setSpeechActive] = useState(true);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto scroll to latest bubble on message append
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentChats, isLoading]);

  // Set up speech recognition on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = profile?.preferredLanguage === "Hindi" ? "hi-IN" : "en-IN";

        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText((prev) => prev + " " + transcript);
          setIsListening(false);
        };

        rec.onerror = (err: any) => {
          console.error("Speech Recognition Error:", err);
          setIsListening(false);
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, [profile]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Voice recognition is not supported in this browser. Try Chrome or Safari! 🎙️");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const handleSuggestionClick = (chip: string) => {
    // Strip emojis for API call
    const cleanChip = chip.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, "").trim();
    sendMessage(cleanChip);
  };

  const handleSpeakText = (text: string) => {
    if (speechActive) {
      speakText(text, profile?.preferredLanguage === "Hindi" ? "hi-IN" : "en-IN");
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[var(--background)] max-w-7xl mx-auto w-full rounded-2xl border border-[var(--card-border)] shadow-md my-4 min-h-[82vh]">
      
      {/* Subject list drawer */}
      <Sidebar />

      {/* Main chat viewport */}
      <main className="flex-1 flex flex-col bg-[var(--card-bg)] overflow-hidden min-h-[500px]">
        
        {/* Chat Header controls */}
        <header className="px-4 py-3 border-b border-[var(--card-border)] flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="text-lg font-extrabold font-display text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span>{SUGGESTION_CHIPS[activeSubject]?.[0]?.split(" ").pop() || "🎓"}</span>
              {activeSubject} Tutor
            </h1>
            <span className="text-[10px] font-bold text-slate-400">
              Grade {profile?.grade || "6"} • {profile?.board || "CBSE"} Curriculum
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Speech mute toggle */}
            <button
              onClick={() => {
                setSpeechActive(!speechActive);
                if (speechActive) stopSpeech();
              }}
              title={speechActive ? "Mute Speech Synthesis" : "Unmute Speech Synthesis"}
              className={`p-2 rounded-xl border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${
                speechActive ? "text-primary-purple" : "text-slate-400"
              }`}
            >
              <VolumeX size={16} />
            </button>

            {/* Clear conversation history */}
            <button
              onClick={() => {
                if (confirm(`Do you want to clear your ${activeSubject} chat history?`)) {
                  clearHistory(activeSubject);
                }
              }}
              title="Clear Subject History"
              className="p-2 rounded-xl border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </header>

        {/* Mode selector section */}
        <section className="px-4 py-2 border-b border-[var(--card-border)] bg-slate-50/50 dark:bg-slate-900/30">
          <ModeSelector />
        </section>

        {/* Conversation Message window */}
        <section className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 min-h-[250px]">
          {currentChats.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 mt-6">
              <div className="w-16 h-16 bg-primary-purple/10 text-primary-purple rounded-full flex items-center justify-center text-3xl mb-3 animate-pulse">
                🧠
              </div>
              <h2 className="text-base font-extrabold font-display text-slate-700 dark:text-slate-300">
                Welcome to {activeSubject} learning classroom!
              </h2>
              <p className="text-xs font-semibold text-slate-400 max-w-sm mt-1 leading-normal">
                Ask a homework question, try one of the suggestions below, or toggle <b>Story Mode</b> for a fun adventure explanation!
              </p>
            </div>
          ) : (
            currentChats.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                onBookmarkToggle={toggleBookmark}
                onSpeak={handleSpeakText}
              />
            ))
          )}

          {isLoading && <TypingIndicator />}
          <div ref={chatEndRef} />
        </section>

        {/* Suggestion Chips */}
        <section className="px-4 py-2 flex items-center gap-2 overflow-x-auto border-t border-[var(--card-border)] bg-slate-50/20 dark:bg-slate-900/10 scrollbar-none">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase whitespace-nowrap">
            Try asking:
          </span>
          {SUGGESTION_CHIPS[activeSubject]?.map((chip) => (
            <button
              key={chip}
              onClick={() => handleSuggestionClick(chip)}
              className="flex items-center gap-1 bg-primary-blue/10 border border-primary-blue/20 hover:bg-primary-blue/20 dark:bg-sky-950/20 dark:border-sky-900/30 text-sky-700 dark:text-sky-400 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors"
            >
              <Sparkles size={10} className="text-amber-500 animate-spin [animation-duration:10s]" />
              {chip}
            </button>
          ))}
        </section>

        {/* Input panel bottom */}
        <footer className="p-4 border-t border-[var(--card-border)]">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-[var(--card-border)] rounded-2xl px-3 py-2 focus-within:ring-2 focus-within:ring-primary-purple/20 transition-all">
            
            {/* Quick Homework Uploader Icon Redirect */}
            <Link
              href="/student/homework"
              title="Upload homework worksheet photo"
              className="p-2 text-slate-400 hover:text-primary-blue rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Image size={20} />
            </Link>

            {/* Voice input */}
            <button
              onClick={toggleListening}
              title={isListening ? "Listening... Speak now!" : "Start Voice Input"}
              className={`p-2 rounded-xl transition-colors ${
                isListening
                  ? "bg-rose-100 dark:bg-rose-950/40 text-rose-500 animate-pulse"
                  : "text-slate-400 hover:text-primary-purple hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>

            {/* Textarea */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={`Ask anything about ${activeSubject}...`}
              className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 dark:text-slate-300 py-1.5 px-2 select-text"
              disabled={isLoading}
              id="chat-input-text"
            />

            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!inputText.trim() || isLoading}
              className={`p-2 rounded-xl transition-all ${
                inputText.trim() && !isLoading
                  ? "bg-gradient-to-r from-primary-purple to-primary-blue text-white shadow-md active:scale-95"
                  : "text-slate-300 dark:text-slate-700 pointer-events-none"
              }`}
              id="chat-send-btn"
            >
              <Send size={18} />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
