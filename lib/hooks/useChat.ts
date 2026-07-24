/**
 * KidMind AI — useChat Custom Hook
 * Connects the chat interface to the Next.js AI routing API, manages speech syntheses,
 * handles visual thinking loading states, and awards chat XP.
 */

import { useCallback } from "react";
import { useChatStore, ChatMessage } from "../../store/chatStore";
import { useStudentStore } from "../../store/studentStore";
import { compileSystemPrompt } from "../ai/prompts";
import { useStudent } from "./useStudent";
import { useAuthStore } from "../../store/authStore";

export function useChat() {
  const conversations = useChatStore((state) => state.conversations);
  const activeSubject = useChatStore((state) => state.activeSubject);
  const activeMode = useChatStore((state) => state.activeMode);
  const activeModel = useChatStore((state) => state.activeModel);
  const isLoading = useChatStore((state) => state.isLoading);
  const error = useChatStore((state) => state.error);
  const bookmarkedMessages = useChatStore((state) => state.bookmarkedMessages);

  const setActiveSubject = useChatStore((state) => state.setActiveSubject);
  const setActiveMode = useChatStore((state) => state.setActiveMode);
  const setActiveModel = useChatStore((state) => state.setActiveModel);
  const addMessage = useChatStore((state) => state.addMessage);
  const clearHistory = useChatStore((state) => state.clearHistory);
  const toggleBookmark = useChatStore((state) => state.toggleBookmark);
  const setLoading = useChatStore((state) => state.setLoading);
  const setError = useChatStore((state) => state.setError);

  const { awardXP, incrementMilestone } = useStudent();
  const profile = useStudentStore((state) => state.profile);

  const currentChats = conversations[activeSubject] || [];

  /**
   * Reads a text string aloud using the browser's Web Speech Synthesis API.
   */
  const speakText = useCallback((text: string, languagePreference = "en-IN") => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    // Stop any active speech first
    window.speechSynthesis.cancel();

    // Strip out markdown bold and emojis before reading
    const cleanText = text
      .replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, "")
      .replace(/\*\*|#|_/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = languagePreference;
    utterance.rate = 0.95; // Slightly slower, perfect for kids!
    
    window.speechSynthesis.speak(utterance);
  }, []);

  /**
   * Sends the current prompt context to our Next.js API routing handler.
   */
  const sendMessage = useCallback(async (text: string, base64Image?: string) => {
    if (!text.trim() && !base64Image) return;
    if (isLoading) return;

    setLoading(true);
    setError(null);

    // 1. Add student message to store
    addMessage(activeSubject, {
      role: "user",
      content: text
    });

    try {
      // Compile prompt using the profile and active modes
      const user = useAuthStore.getState().user;
      const name = user?.name || "Explorer";
      const grade = profile?.grade || "6";
      const board = profile?.board || "CBSE";

      const systemPrompt = compileSystemPrompt(
        { name, grade, board },
        activeSubject,
        activeMode
      );

      // Collect recent messages for prompt history
      const history = currentChats.map(c => ({
        role: c.role,
        content: c.content
      }));

      // Call API Route
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemPrompt,
          messages: [...history, { role: "user", content: text }],
          subject: activeSubject,
          base64Image
        })
      });

      if (!response.ok) {
        throw new Error("Learning Assistant API encountered an issue. Let's try again!");
      }

      const data = await response.json();
      
      // 2. Set the active model and add AI response to store
      setActiveModel(data.modelName || "Claude 3.5 Sonnet");
      addMessage(activeSubject, {
        role: "assistant",
        content: data.response
      });

      // 3. Award XP & Increment Milestones
      awardXP(15); // +15 XP for learning chat!
      incrementMilestone("totalSessionsCount");
      if (activeSubject === "Mathematics") {
        incrementMilestone("mathProblemsSolved");
      } else if (activeSubject === "Science") {
        incrementMilestone("scienceSessionsDone");
      }

    } catch (err: any) {
      console.error("Chat error:", err);
      setError(err.message || "Failed to fetch response");
      
      // Add error fallback message
      addMessage(activeSubject, {
        role: "assistant",
        content: "Oops! 🌟 My cosmic transmission was interrupted. Could you please ask your question again? 🚀"
      });
    } finally {
      setLoading(false);
    }
  }, [
    isLoading,
    activeSubject,
    activeMode,
    currentChats,
    profile,
    addMessage,
    setActiveModel,
    awardXP,
    incrementMilestone,
    setLoading,
    setError
  ]);

  return {
    currentChats,
    activeSubject,
    activeMode,
    activeModel,
    isLoading,
    error,
    bookmarkedMessages,
    setActiveSubject,
    setActiveMode,
    sendMessage,
    clearHistory,
    toggleBookmark,
    speakText,
    stopSpeech: () => typeof window !== "undefined" && window.speechSynthesis && window.speechSynthesis.cancel()
  };
}
