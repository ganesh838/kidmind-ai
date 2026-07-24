/**
 * KidMind AI — useQuiz Custom Hook
 * Handles AI-generated and fallback CBSE quizzes, scoring, timers, hint purchases (costs 5 XP),
 * and dynamic quiz results logging.
 */

import { useState, useCallback, useRef, useEffect } from "react";
import { useStudent } from "./useStudent";

export interface QuizQuestion {
  id: string;
  type: "mcq" | "boolean" | "fill";
  question: string;
  options?: string[]; // MCQs only
  correctAnswer: string;
  explanation: string;
  hint: string;
}

interface QuizState {
  subject: string;
  difficulty: "Easy" | "Medium" | "Hard";
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, string>;
  score: number;
  timeTaken: number;
  xpEarned: number;
  status: "setup" | "active" | "results";
  hintUnlocked: Record<number, boolean>;
}

// ----------------------------------------------------
// Priority CBSE Subjects Local Questions Database (fallback)
// ----------------------------------------------------
const MOCK_QUIZ_DATABASE: Record<string, QuizQuestion[]> = {
  Mathematics: [
    {
      id: "math_q1",
      type: "mcq",
      question: "Which of the following is equivalent to the fraction 3/4?",
      options: ["6/8", "9/12", "12/16", "All of the above"],
      correctAnswer: "All of the above",
      explanation: "Fractions are equivalent if their simplified forms are identical. Dividing 6/8, 9/12, or 12/16 top and bottom by their common factor simplifies all of them to 3/4! 🍕",
      hint: "Multiply both the top and bottom of 3/4 by 2, 3, or 4 and see what you get!"
    },
    {
      id: "math_q2",
      type: "fill",
      question: "Solve the algebraic equation for x: 3x - 5 = 10. x = ?",
      correctAnswer: "5",
      explanation: "Add 5 to both sides to get 3x = 15. Then divide both sides by 3, leaving x = 5! ⚖️",
      hint: "Get the 3x by itself first by adding 5 to 10!"
    },
    {
      id: "math_q3",
      type: "boolean",
      question: "Is it true that an algebraic expression with a single term is called a monomial?",
      correctAnswer: "True",
      explanation: "Yes! 'Mono' means single, so an algebraic expression with only one term (like 5x or 7y²) is called a monomial. 📚",
      hint: "Remember the prefix 'Mono' like in monocle or monorail!"
    }
  ],
  Science: [
    {
      id: "sci_q1",
      type: "mcq",
      question: "Which cell organelle is famously known as the 'Powerhouse of the Cell'?",
      options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
      correctAnswer: "Mitochondria",
      explanation: "Mitochondria act like tiny power plants inside the cell, generating energy (ATP) for cells to carry out all active functions! ⚡",
      hint: "It looks like a tiny sausage and burns glucose to give us active energy!"
    },
    {
      id: "sci_q2",
      type: "boolean",
      question: "Sound travels faster in a vacuum compared to solid materials. True or False?",
      correctAnswer: "False",
      explanation: "Sound is a mechanical wave and requires a physical medium (like air, water, or metal) to travel. Since space or vacuum has no air molecules, sound cannot travel through it at all! 🌌",
      hint: "Can sound waves bounce off something if there are absolutely no air molecules?"
    },
    {
      id: "sci_q3",
      type: "fill",
      question: "What green pigment inside plant leaves absorbs sunlight during photosynthesis?",
      correctAnswer: "chlorophyll",
      explanation: "Chlorophyll is the green coloring pigment inside chloroplasts that acts as the cooking pan, capturing light energy for cooking glucose! 🍃",
      hint: "Its name starts with 'Chlo' and it makes plants green!"
    }
  ],
  English: [
    {
      id: "eng_q1",
      type: "mcq",
      question: "Select the sentence that has the correct usage of the relative pronoun:",
      options: [
        "The boy which won the spelling bee is my cousin.",
        "The boy who won the spelling bee is my cousin.",
        "The boy whose won the spelling bee is my cousin.",
        "The boy whom won the spelling bee is my cousin."
      ],
      correctAnswer: "The boy who won the spelling bee is my cousin.",
      explanation: "We use 'who' when referring to people as subjects of a clause. 'Which' is used for objects, and 'whose' shows possession! 🦁",
      hint: "Ask yourself: is the boy a person or a non-living object?"
    },
    {
      id: "eng_q2",
      type: "fill",
      question: "Identify the action verb in the sentence: 'The fast cheetah chased the deer.'",
      correctAnswer: "chased",
      explanation: "Verbs are action words. 'Chased' is the physical action performed by the cheetah! 🏃‍♂️",
      hint: "What action did the cheetah actually do to the deer?"
    }
  ],
  "Social Studies": [
    {
      id: "ss_q1",
      type: "mcq",
      question: "Who was the founder of the Maurya Empire in ancient India?",
      options: ["Ashoka the Great", "Chandragupta Maurya", "Samudragupta", "Harsha"],
      correctAnswer: "Chandragupta Maurya",
      explanation: "Chandragupta Maurya founded the empire in 322 BCE with the guidance of his wise advisor, Chanakya! 🏰",
      hint: "He was the grandfather of Ashoka the Great, and Chanakya was his chief guide!"
    },
    {
      id: "ss_q2",
      type: "mcq",
      question: "Which of the following is the longest river in the world?",
      options: ["Amazon River", "Nile River", "Ganga River", "Yangtze River"],
      correctAnswer: "Nile River",
      explanation: "The Nile River, stretching over 6,650 kilometers through Africa, is recognized as the longest river in the world, while the Amazon has the largest water volume! 🗺️",
      hint: "It flows through Egypt and historically sustained their ancient civilization!"
    }
  ],
  "General Knowledge": [
    {
      id: "gk_q1",
      type: "mcq",
      question: "Which Indian festival is globally celebrated as the 'Festival of Lights'?",
      options: ["Holi", "Diwali", "Eid", "Navratri"],
      correctAnswer: "Diwali",
      explanation: "Diwali (Deepavali) is the festival of lights representing the victory of light over darkness and knowledge over ignorance! 🪔✨",
      hint: "People light oil lamps (diyas) and make beautiful rangoli patterns!"
    },
    {
      id: "gk_q2",
      type: "fill",
      question: "How many bones are there in an adult human body?",
      correctAnswer: "206",
      explanation: "An adult human skeleton consists of exactly 260 bones, though babies are born with about 300 smaller bones that fuse together over time! 💀",
      hint: "It is a three-digit number starting with 2 and ending with 6!"
    }
  ]
};

export function useQuiz() {
  const [state, setState] = useState<QuizState>({
    subject: "Mathematics",
    difficulty: "Medium",
    questions: [],
    currentIndex: 0,
    answers: {},
    score: 0,
    timeTaken: 0,
    xpEarned: 0,
    status: "setup",
    hintUnlocked: {}
  });

  const { awardXP, incrementMilestone, profile, updateProfile } = useStudent();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Stop timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  /**
   * Starts a dynamic quiz session
   */
  const startQuiz = useCallback(async (subject: string, difficulty: "Easy" | "Medium" | "Hard", numQuestions = 5) => {
    setState({
      subject,
      difficulty,
      questions: [],
      currentIndex: 0,
      answers: {},
      score: 0,
      timeTaken: 0,
      xpEarned: 0,
      status: "active",
      hintUnlocked: {}
    });

    // Start time counters
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setState((prev) => ({
        ...prev,
        timeTaken: prev.timeTaken + 1
      }));
    }, 1000);

    try {
      // Call server side API to compile dynamic questions
      const response = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, difficulty, numQuestions })
      });

      if (!response.ok) {
        throw new Error("Quiz API failed, using fallback database.");
      }

      const data = await response.json();
      setState((prev) => ({
        ...prev,
        questions: data.questions || MOCK_QUIZ_DATABASE[subject] || MOCK_QUIZ_DATABASE.Mathematics
      }));

    } catch (err) {
      console.warn("Quiz API failed, loading local priority CBSE database:", err);
      // Load from local database
      const fallbackList = MOCK_QUIZ_DATABASE[subject] || MOCK_QUIZ_DATABASE.Mathematics;
      setState((prev) => ({
        ...prev,
        questions: fallbackList
      }));
    }
  }, []);

  /**
   * Submits an answer for the current question
   */
  const submitAnswer = useCallback((answer: string) => {
    setState((prev) => {
      const q = prev.questions[prev.currentIndex];
      const isCorrect = q.correctAnswer.trim().toLowerCase() === answer.trim().toLowerCase();
      const updatedAnswers = { ...prev.answers, [prev.currentIndex]: answer };
      const nextScore = isCorrect ? prev.score + 1 : prev.score;

      return {
        ...prev,
        answers: updatedAnswers,
        score: nextScore
      };
    });
  }, []);

  /**
   * Unlocks the current question's hint at the cost of 5 XP
   */
  const buyHint = useCallback(() => {
    if (!profile) return false;
    
    // Check if student has at least 5 XP
    if (profile.xpPoints < 5) {
      alert("You need at least 5 XP to buy a hint! Solve more questions to earn XP! 🚀");
      return false;
    }

    // Subtract 5 XP
    updateProfile({
      xpPoints: profile.xpPoints - 5
    });

    setState((prev) => ({
      ...prev,
      hintUnlocked: { ...prev.hintUnlocked, [prev.currentIndex]: true }
    }));

    return true;
  }, [profile, updateProfile]);

  /**
   * Proceeds to the next question or compiles results
   */
  const nextQuestion = useCallback(() => {
    setState((prev) => {
      const isLast = prev.currentIndex === prev.questions.length - 1;
      
      if (isLast) {
        // Stop timer
        if (timerRef.current) clearInterval(timerRef.current);
        
        // Calculate XP Reward: +20 XP completion bonus + (score * 10 XP)
        const completionBonus = 20;
        const correctAnswers = prev.score;
        const correctnessXP = correctAnswers * 10;
        const totalXPEarned = completionBonus + correctnessXP;

        // Allocate XP points to student store
        setTimeout(() => {
          awardXP(totalXPEarned);
          incrementMilestone("totalQuizzesTaken");
          
          if (correctAnswers === prev.questions.length) {
            incrementMilestone("quizPerfectScores");
          }
        }, 100);

        return {
          ...prev,
          status: "results",
          xpEarned: totalXPEarned
        };
      }

      return {
        ...prev,
        currentIndex: prev.currentIndex + 1
      };
    });
  }, [awardXP, incrementMilestone]);

  const resetQuiz = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setState({
      subject: "Mathematics",
      difficulty: "Medium",
      questions: [],
      currentIndex: 0,
      answers: {},
      score: 0,
      timeTaken: 0,
      xpEarned: 0,
      status: "setup",
      hintUnlocked: {}
    });
  }, []);

  const activeQuestion = state.questions[state.currentIndex];
  const totalQuestions = state.questions.length;
  const isAnswered = state.answers[state.currentIndex] !== undefined;

  return {
    ...state,
    activeQuestion,
    totalQuestions,
    isAnswered,
    startQuiz,
    submitAnswer,
    buyHint,
    nextQuestion,
    resetQuiz
  };
}
