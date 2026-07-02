"use client";

import { useEffect, useState, useRef } from "react";

interface AnswerData {
  text: string;
  code?: string;
}

interface AnswersMap {
  [questionId: string]: AnswerData;
}

/**
 * Reusable client-side hook managing active question transitions, countdowns,
 * local storage checkpoints, and debounced database sync states.
 */
export function useInterviewSession(
  interviewId: string,
  questions: { id: string; codeBoiler: string | null }[]
) {
  const storageKey = `interview-session-${interviewId}`;

  // State Initializer: Hydrate index directly from cache during creation
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.currentQuestionIndex !== undefined) {
            return parsed.currentQuestionIndex;
          }
        }
      } catch (e) {
        console.error("Failed to load currentQuestionIndex from cache:", e);
      }
    }
    return 0;
  });

  // State Initializer: Hydrate answers directly from cache during creation
  const [answers, setAnswers] = useState<AnswersMap>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.answers) {
            return parsed.answers;
          }
        }
      } catch (e) {
        console.error("Failed to load answers map from cache:", e);
      }
    }
    const initialAnswers: AnswersMap = {};
    questions.forEach((q) => {
      initialAnswers[q.id] = {
        text: "",
        code: q.codeBoiler || undefined,
      };
    });
    return initialAnswers;
  });

  // State Initializer: Hydrate remaining countdown directly from cache
  const [timeLeft, setTimeLeft] = useState<number>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.timeLeft !== undefined) {
            return parsed.timeLeft;
          }
        }
      } catch (e) {
        console.error("Failed to load timeLeft from cache:", e);
      }
    }
    return 1800; // 30 minutes fallback
  });

  const [isSaving, setIsSaving] = useState(false);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync answers and schedule background database autosaves
  const updateAnswer = (questionId: string, data: Partial<AnswerData>) => {
    setAnswers((prev) => {
      const updated = {
        ...prev,
        [questionId]: {
          ...prev[questionId],
          ...data,
        },
      };

      // Sync state immediately to localStorage
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          currentQuestionIndex,
          answers: updated,
          timeLeft,
        })
      );

      // Debounce Autosave
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      setIsSaving(true);
      saveTimeoutRef.current = setTimeout(async () => {
        try {
          // Simulation of background database sync
          await new Promise((resolve) => setTimeout(resolve, 800));
          setIsSaving(false);
        } catch {
          setIsSaving(false);
        }
      }, 1500);

      return updated;
    });
  };

  // Sync index changes to local storage
  const setIndexAndPersist = (index: number) => {
    setCurrentQuestionIndex(index);
    try {
      const saved = localStorage.getItem(storageKey);
      const parsed = saved ? JSON.parse(saved) : {};
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          ...parsed,
          currentQuestionIndex: index,
        })
      );
    } catch {}
  };

  // Timer tick updates
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const nextTime = prev > 0 ? prev - 1 : 0;

        // Save remaining time to cache every 10 seconds
        if (nextTime % 10 === 0) {
          try {
            const saved = localStorage.getItem(storageKey);
            const parsed = saved ? JSON.parse(saved) : {};
            localStorage.setItem(
              storageKey,
              JSON.stringify({
                ...parsed,
                timeLeft: nextTime,
              })
            );
          } catch {}
        }
        return nextTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [storageKey]);

  // Clear cache helper
  const resetSession = () => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    localStorage.removeItem(storageKey);
  };

  return {
    currentQuestionIndex,
    setCurrentQuestionIndex: setIndexAndPersist,
    answers,
    updateAnswer,
    timeLeft,
    isSaving,
    resetSession,
  };
}
