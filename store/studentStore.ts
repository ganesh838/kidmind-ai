/**
 * KidMind AI — Zustand Student Profile Store
 * Manages gamified student parameters (streaks, XP, level, badges, curriculum details).
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getLevelInfo, checkNewBadgeUnlocks, StudentMilestones } from "../lib/gamification/xpEngine";

export interface StudentProfile {
  grade: string;
  board: string;
  age: number;
  preferredLanguage: string;
  learningSpeed: "slow" | "medium" | "fast";
  weakSubjects: string[];
  favoriteTopics: string[];
  xpPoints: number;
  level: number;
  levelTitle: string;
  streakDays: number;
  badgesEarned: string[];
  lastActiveDate: string | null;
  dailyAvailabilityHours: number; // For study planner
  linkedParentId: string | null;
  
  // Stats tracking for badge unlocks
  milestones: {
    mathProblemsSolved: number;
    scienceSessionsDone: number;
    totalQuizzesTaken: number;
    quizPerfectScores: number;
    homeworkUploadsCount: number;
    totalSessionsCount: number;
    languagesUsed: number;
    activeHours: number[];
  };
}

interface StudentStore {
  profile: StudentProfile | null;
  newlyUnlockedBadges: string[]; // Temp buffer for Level Up / Badge Confetti triggers!
  
  // Actions
  initializeProfile: (grade: string, board: string, age: number, name: string) => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  addXP: (amount: number) => { leveledUp: boolean; newLevel: number; newBadgesCount: number };
  incrementMilestone: (key: keyof StudentProfile["milestones"]) => void;
  recordActiveHour: (hour: number) => void;
  clearNewBadgesBuffer: () => void;
}

const DEFAULT_PROFILE: StudentProfile = {
  grade: "6",
  board: "CBSE",
  age: 11,
  preferredLanguage: "English",
  learningSpeed: "medium",
  weakSubjects: ["Mathematics"],
  favoriteTopics: ["Space stars", "Robotics", "Adventure novels"],
  xpPoints: 0,
  level: 1,
  levelTitle: "Beginner",
  streakDays: 1,
  badgesEarned: [],
  lastActiveDate: null,
  dailyAvailabilityHours: 2,
  linkedParentId: null,
  milestones: {
    mathProblemsSolved: 0,
    scienceSessionsDone: 0,
    totalQuizzesTaken: 0,
    quizPerfectScores: 0,
    homeworkUploadsCount: 0,
    totalSessionsCount: 0,
    languagesUsed: 1,
    activeHours: []
  }
};

export const useStudentStore = create<StudentStore>()(
  persist(
    (set, get) => ({
      profile: null,
      newlyUnlockedBadges: [],

      initializeProfile: (grade, board, age, name) => {
        const initial = {
          ...DEFAULT_PROFILE,
          grade,
          board,
          age,
          lastActiveDate: new Date().toDateString()
        };
        set({ profile: initial });
      },

      updateProfile: (updates) => {
        set((state) => {
          if (!state.profile) return {};
          return { profile: { ...state.profile, ...updates } };
        });
      },

      addXP: (amount) => {
        const state = get();
        if (!state.profile) return { leveledUp: false, newLevel: 1, newBadgesCount: 0 };

        const currentProfile = state.profile;
        const nextXp = currentProfile.xpPoints + amount;
        
        // Calculate Level Info
        const levelInfo = getLevelInfo(nextXp);
        const leveledUp = levelInfo.level > currentProfile.level;

        // Check for new badges
        const newlyUnlocked = checkNewBadgeUnlocks(
          currentProfile.badgesEarned,
          nextXp,
          { ...currentProfile.milestones, streakDays: currentProfile.streakDays }
        );

        const newBadgeIds = newlyUnlocked.map((b) => b.id);
        const nextBadges = [...currentProfile.badgesEarned, ...newBadgeIds];

        set({
          profile: {
            ...currentProfile,
            xpPoints: nextXp,
            level: levelInfo.level,
            levelTitle: levelInfo.title,
            badgesEarned: nextBadges
          },
          newlyUnlockedBadges: [...state.newlyUnlockedBadges, ...newBadgeIds]
        });

        return {
          leveledUp,
          newLevel: levelInfo.level,
          newBadgesCount: newlyUnlocked.length
        };
      },

      incrementMilestone: (key) => {
        set((state) => {
          if (!state.profile) return {};
          const currentMilestones = state.profile.milestones;
          const nextVal = (currentMilestones[key] as number) + 1;
          
          const updatedMilestones = {
            ...currentMilestones,
            [key]: nextVal
          };

          // Re-trigger badge check on milestone updates
          const newlyUnlocked = checkNewBadgeUnlocks(
            state.profile.badgesEarned,
            state.profile.xpPoints,
            { ...updatedMilestones, streakDays: state.profile.streakDays }
          );
          const newBadgeIds = newlyUnlocked.map((b) => b.id);
          const nextBadges = [...state.profile.badgesEarned, ...newBadgeIds];

          return {
            profile: {
              ...state.profile,
              badgesEarned: nextBadges,
              milestones: updatedMilestones
            },
            newlyUnlockedBadges: [...state.newlyUnlockedBadges, ...newBadgeIds]
          };
        });
      },

      recordActiveHour: (hour) => {
        set((state) => {
          if (!state.profile) return {};
          const hours = state.profile.milestones.activeHours;
          if (hours.includes(hour)) return {};

          const updatedMilestones = {
            ...state.profile.milestones,
            activeHours: [...hours, hour]
          };

          return {
            profile: {
              ...state.profile,
              milestones: updatedMilestones
            }
          };
        });
      },

      clearNewBadgesBuffer: () => {
        set({ newlyUnlockedBadges: [] });
      }
    }),
    {
      name: "kidmind-student-profile"
    }
  )
);
