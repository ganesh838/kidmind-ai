/**
 * KidMind AI — Zustand Chat Store
 * Manages chat conversations, subject filters, active modes, active model displays, and bookmarked messages.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AIMessage } from "../lib/ai/claude";

export interface ChatMessage extends AIMessage {
  id: string;
  timestamp: string;
  subject: string;
  mode: string;
  model: string;
  bookmarked?: boolean;
}

interface ChatStore {
  conversations: Record<string, ChatMessage[]>; // Key: subject name
  activeSubject: string;
  activeMode: string;
  activeModel: string;
  isLoading: boolean;
  error: string | null;
  bookmarkedMessages: ChatMessage[];

  // Actions
  setActiveSubject: (subject: string) => void;
  setActiveMode: (mode: string) => void;
  setActiveModel: (model: string) => void;
  addMessage: (subject: string, message: Omit<ChatMessage, "id" | "timestamp" | "subject" | "mode" | "model">) => ChatMessage;
  clearHistory: (subject: string) => void;
  toggleBookmark: (messageId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set) => ({
      conversations: {},
      activeSubject: "Mathematics",
      activeMode: "explain",
      activeModel: "Claude 3.5 Sonnet",
      isLoading: false,
      error: null,
      bookmarkedMessages: [],

      setActiveSubject: (subject) => set({ activeSubject: subject }),
      
      setActiveMode: (mode) => set({ activeMode: mode }),

      setActiveModel: (model) => set({ activeModel: model }),

      addMessage: (subject, message) => {
        const newMessage: ChatMessage = {
          ...message,
          id: `msg_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date().toISOString(),
          subject,
          mode: useChatStore.getState().activeMode,
          model: useChatStore.getState().activeModel
        };

        set((state) => {
          const currentChats = state.conversations[subject] || [];
          return {
            conversations: {
              ...state.conversations,
              [subject]: [...currentChats, newMessage]
            }
          };
        });

        return newMessage;
      },

      clearHistory: (subject) => {
        set((state) => {
          const updatedConversations = { ...state.conversations };
          delete updatedConversations[subject];
          return { conversations: updatedConversations };
        });
      },

      toggleBookmark: (messageId) => {
        set((state) => {
          // Find the message across all conversations
          let foundMsg: ChatMessage | undefined;
          
          const updatedConversations = { ...state.conversations };
          for (const subject in updatedConversations) {
            updatedConversations[subject] = updatedConversations[subject].map((msg) => {
              if (msg.id === messageId) {
                const nextBookmark = !msg.bookmarked;
                foundMsg = { ...msg, bookmarked: nextBookmark };
                return foundMsg;
              }
              return msg;
            });
          }

          if (!foundMsg) return {};

          const currentlyBookmarked = state.bookmarkedMessages;
          let nextBookmarks = [];

          if (foundMsg.bookmarked) {
            // Add to bookmarks if not exists
            if (!currentlyBookmarked.some((m) => m.id === messageId)) {
              nextBookmarks = [...currentlyBookmarked, foundMsg];
            } else {
              nextBookmarks = currentlyBookmarked;
            }
          } else {
            // Remove from bookmarks
            nextBookmarks = currentlyBookmarked.filter((m) => m.id !== messageId);
          }

          return {
            conversations: updatedConversations,
            bookmarkedMessages: nextBookmarks
          };
        });
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error })
    }),
    {
      name: "kidmind-chat-store"
    }
  )
);
