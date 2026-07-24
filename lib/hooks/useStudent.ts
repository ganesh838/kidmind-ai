/**
 * KidMind AI — useStudent Custom Hook
 * Handles student streak checking, XP rewards, milestone tracking, and badge unlock achievements.
 */

import { useCallback } from "react";
import { useStudentStore, StudentProfile } from "../../store/studentStore";
import { getLevelInfo } from "../gamification/xpEngine";
import canvasConfetti from "canvas-confetti";

export function useStudent() {
  const profile = useStudentStore((state) => state.profile);
  const newlyUnlockedBadges = useStudentStore((state) => state.newlyUnlockedBadges);
  const initializeProfile = useStudentStore((state) => state.initializeProfile);
  const updateProfile = useStudentStore((state) => state.updateProfile);
  const addXPAction = useStudentStore((state) => state.addXP);
  const incrementMilestoneAction = useStudentStore((state) => state.incrementMilestone);
  const recordActiveHour = useStudentStore((state) => state.recordActiveHour);
  const clearNewBadgesBuffer = useStudentStore((state) => state.clearNewBadgesBuffer);

  /**
   * Helper to trigger beautiful fullscreen celebratory confetti on level-up or badge unlocks
   */
  const triggerConfetti = useCallback(() => {
    canvasConfetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#4FC3F7", "#AB47BC", "#FFD54F", "#FF7043", "#66BB6A"]
    });
  }, []);

  /**
   * Safe wrapper to award XP and notify UI of achievements
   */
  const awardXP = useCallback((amount: number) => {
    if (!profile) return { leveledUp: false, newLevel: 1, newBadgesCount: 0 };
    
    const result = addXPAction(amount);
    
    if (result.leveledUp || result.newBadgesCount > 0) {
      triggerConfetti();
    }
    
    return result;
  }, [profile, addXPAction, triggerConfetti]);

  /**
   * Tracks special actions to award achievements
   */
  const incrementMilestone = useCallback((key: keyof StudentProfile["milestones"]) => {
    incrementMilestoneAction(key);
    
    // Check if new badges unlocked and confetti is needed
    setTimeout(() => {
      const state = useStudentStore.getState();
      if (state.newlyUnlockedBadges.length > 0) {
        triggerConfetti();
      }
    }, 100);
  }, [incrementMilestoneAction, triggerConfetti]);

  /**
   * Computes daily logins and calculates the current learning streak.
   * Runs automatically inside the Student Dashboard layout.
   */
  const checkDailyStreak = useCallback(() => {
    if (!profile) return;

    const todayStr = new Date().toDateString();
    const lastActive = profile.lastActiveDate;

    if (lastActive === todayStr) {
      // Already logged in today, keep streak as is
      return;
    }

    const currentHour = new Date().getHours();
    recordActiveHour(currentHour);

    if (lastActive === null) {
      updateProfile({
        streakDays: 1,
        lastActiveDate: todayStr
      });
      awardXP(10); // First-ever login reward!
      return;
    }

    const lastDate = new Date(lastActive);
    const todayDate = new Date(todayStr);
    
    // Calculate difference in days
    const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Consecutive login! Increment streak!
      const nextStreak = profile.streakDays + 1;
      updateProfile({
        streakDays: nextStreak,
        lastActiveDate: todayStr
      });
      
      // Award login XP + streak bonus!
      const streakBonus = Math.min(nextStreak * 2, 20); // Cap streak bonus at 20 XP
      awardXP(10 + streakBonus);
    } else if (diffDays > 1) {
      // Missed a day! Reset streak to 1
      updateProfile({
        streakDays: 1,
        lastActiveDate: todayStr
      });
      awardXP(10); // Standard login reward
    }
  }, [profile, recordActiveHour, updateProfile, awardXP, incrementMilestoneAction]);

  return {
    profile,
    newlyUnlockedBadges,
    initializeProfile,
    updateProfile,
    awardXP,
    incrementMilestone,
    checkDailyStreak,
    clearNewBadgesBuffer,
    triggerConfetti
  };
}
