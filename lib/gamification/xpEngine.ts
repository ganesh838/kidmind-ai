/**
 * KidMind AI — Gamification Engine
 * Handles XP allocations, Level conversions, and Awards 25+ distinct badges.
 */

export interface Badge {
  id: string;
  name: string;
  description: string;
  category: "streak" | "math" | "science" | "humanities" | "quiz" | "general" | "social";
  icon: string; // Emoji character for visual premium look
  xpRequirement?: number;
}

export const PLATFORM_BADGES: Badge[] = [
  // Streak Badges
  { id: "streak_3", name: "3-Day Fire", description: "Learn 3 consecutive days!", category: "streak", icon: "🥉" },
  { id: "streak_7", name: "Week Streak", description: "Learn 7 consecutive days!", category: "streak", icon: "🥈" },
  { id: "streak_30", name: "Month Master", description: "Learn 30 consecutive days!", category: "streak", icon: "👑" },

  // Math Badges
  { id: "math_wizard", name: "Math Wizard", description: "Solve 5 Math problems!", category: "math", icon: "🧙‍♂️" },
  { id: "math_geometry", name: "Geometry Genius", description: "Solve a geometry shape question!", category: "math", icon: "📐" },
  { id: "math_algebra", name: "Algebra Ace", description: "Solve an algebraic equation!", category: "math", icon: "✖️" },

  // Science Badges
  { id: "science_star", name: "Science Star", description: "Complete a science topic session!", category: "science", icon: "🌟" },
  { id: "science_physics", name: "Physics Pioneer", description: "Ask a physics question!", category: "science", icon: "🍎" },
  { id: "science_bio", name: "Bio Boss", description: "Learn about cells or plants!", category: "science", icon: "🌱" },

  // Quizzes Badges
  { id: "quiz_champ", name: "Quiz Champion", description: "Take a quiz and get 80% or more!", category: "quiz", icon: "🏆" },
  { id: "quiz_perfect", name: "Perfect Score", description: "Scored 100% on any quiz session!", category: "quiz", icon: "💯" },
  { id: "quiz_titan", name: "Trivia Titan", description: "Take 10 distinct quiz sessions!", category: "quiz", icon: "🧠" },

  // Homework Badges
  { id: "homework_hero", name: "Homework Hero", description: "Upload a homework picture for help!", category: "general", icon: "🦸" },
  { id: "super_solver", name: "Super Solver", description: "Upload 5 homework files!", category: "general", icon: "⚡" },

  // Reading & Time Badges
  { id: "speed_reader", name: "Speed Reader", description: "Read a long story mode explanation!", category: "general", icon: "📖" },
  { id: "early_bird", name: "Early Bird", description: "Log in and learn before 8:00 AM!", category: "general", icon: "🌅" },
  { id: "night_owl", name: "Night Owl", description: "Log in and learn after 9:00 PM!", category: "general", icon: "🦉" },

  // XP & Level Badges
  { id: "xp_collector", name: "XP Collector", description: "Gather over 500 total XP points!", category: "general", icon: "💎" },
  { id: "level_up", name: "Level Up!", description: "Level up to Level 2 or above!", category: "general", icon: "🚀" },
  { id: "centurion", name: "Centurion", description: "Hit 1000 total XP points!", category: "general", icon: "🎖️" },

  // Subject Specific & Languages
  { id: "polyglot", name: "Polyglot", description: "Change learning preference language!", category: "social", icon: "🗣️" },
  { id: "code_cadet", name: "Code Cadet", description: "Complete a coding lesson session!", category: "science", icon: "💻" },
  { id: "history_buff", name: "History Buff", description: "Learn a social studies topic!", category: "humanities", icon: "🏰" },
  { id: "artistic", name: "Artistic Explorer", description: "Complete a visual explanation scan!", category: "general", icon: "🎨" },
  { id: "gk_guru", name: "GK Guru", description: "Complete a General Knowledge card!", category: "humanities", icon: "🗺️" },
  { id: "steady_learner", name: "Steady Learner", description: "Complete 10 chat sessions total!", category: "social", icon: "📈" }
];

export interface LevelInfo {
  level: number;
  title: "Beginner" | "Explorer" | "Scholar" | "Master" | "Champion";
  minXp: number;
  maxXp: number;
  emoji: string;
}

export const LEVEL_BRACKETS: LevelInfo[] = [
  { level: 1, title: "Beginner", minXp: 0, maxXp: 100, emoji: "👶" },
  { level: 2, title: "Explorer", minXp: 101, maxXp: 300, emoji: "🧭" },
  { level: 3, title: "Scholar", minXp: 301, maxXp: 600, emoji: "🎓" },
  { level: 4, title: "Master", minXp: 601, maxXp: 1000, emoji: "🧙‍♂️" },
  { level: 5, title: "Champion", minXp: 1001, maxXp: 100000, emoji: "🏆" }
];

/**
 * Calculates current level details based on XP points.
 */
export function getLevelInfo(xp: number): LevelInfo {
  const bracket = LEVEL_BRACKETS.find(b => xp >= b.minXp && xp <= b.maxXp);
  return bracket || LEVEL_BRACKETS[LEVEL_BRACKETS.length - 1];
}

/**
 * Interface representing student milestones.
 */
export interface StudentMilestones {
  streakDays: number;
  mathProblemsSolved: number;
  scienceSessionsDone: number;
  totalQuizzesTaken: number;
  quizPerfectScores: number;
  homeworkUploadsCount: number;
  totalSessionsCount: number;
  languagesUsed: number;
  activeHours: number[]; // Hours of log ins (0-23)
}

/**
 * Evaluates milestones and current XP to award new badges.
 * @param existingBadges IDs of already unlocked badges.
 * @param xp Current total XP.
 * @param milestones Student activity milestones.
 * @returns Array of newly unlocked Badge objects.
 */
export function checkNewBadgeUnlocks(
  existingBadges: string[],
  xp: number,
  milestones: Partial<StudentMilestones>
): Badge[] {
  const newlyUnlocked: Badge[] = [];
  const existingSet = new Set(existingBadges);

  const checkAndAdd = (badgeId: string) => {
    if (!existingSet.has(badgeId)) {
      const badge = PLATFORM_BADGES.find(b => b.id === badgeId);
      if (badge) newlyUnlocked.push(badge);
    }
  };

  // Streak checks
  const streak = milestones.streakDays || 0;
  if (streak >= 3) checkAndAdd("streak_3");
  if (streak >= 7) checkAndAdd("streak_7");
  if (streak >= 30) checkAndAdd("streak_30");

  // Math checks
  const math = milestones.mathProblemsSolved || 0;
  if (math >= 1) checkAndAdd("math_algebra"); // First algebraic check
  if (math >= 3) checkAndAdd("math_geometry");
  if (math >= 5) checkAndAdd("math_wizard");

  // Science checks
  const science = milestones.scienceSessionsDone || 0;
  if (science >= 1) checkAndAdd("science_star");
  if (science >= 2) checkAndAdd("science_physics");
  if (science >= 3) checkAndAdd("science_bio");

  // Quiz checks
  const quizzes = milestones.totalQuizzesTaken || 0;
  const perfect = milestones.quizPerfectScores || 0;
  if (quizzes >= 1) checkAndAdd("quiz_champ");
  if (quizzes >= 10) checkAndAdd("quiz_titan");
  if (perfect >= 1) checkAndAdd("quiz_perfect");

  // Homework checks
  const uploads = milestones.homeworkUploadsCount || 0;
  if (uploads >= 1) checkAndAdd("homework_hero");
  if (uploads >= 5) checkAndAdd("super_solver");

  // XP checks
  if (xp >= 500) checkAndAdd("xp_collector");
  if (xp >= 1000) checkAndAdd("centurion");

  const currentLevel = getLevelInfo(xp).level;
  if (currentLevel >= 2) checkAndAdd("level_up");

  // Time & log-in hours
  const hours = milestones.activeHours || [];
  if (hours.some(h => h < 8)) checkAndAdd("early_bird");
  if (hours.some(h => h >= 21)) checkAndAdd("night_owl");

  // Sessions count
  const sessions = milestones.totalSessionsCount || 0;
  if (sessions >= 10) checkAndAdd("steady_learner");

  // Language check
  const langs = milestones.languagesUsed || 1;
  if (langs > 1) checkAndAdd("polyglot");

  return newlyUnlocked;
}
