"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  PracticePack,
  Question,
  Topic,
  UploadedFile,
  TopicMastery,
  DailyActivity,
} from "../types";
import {
  seedPracticePack,
  seedTopicMastery,
  seedDailyActivity,
  seedTopics,
} from "../data/seed";

interface AppState {
  packs: PracticePack[];
  topicMastery: TopicMastery[];
  dailyActivity: DailyActivity[];
  initialized: boolean;

  // Actions
  initialize: () => void;
  addPack: (pack: PracticePack) => void;
  updatePack: (id: string, updates: Partial<PracticePack>) => void;
  deletePack: (id: string) => void;
  getPack: (id: string) => PracticePack | undefined;

  // Question actions
  toggleMastered: (packId: string, questionId: string) => void;
  toggleBookmarked: (packId: string, questionId: string) => void;
  updateQuestion: (packId: string, questionId: string, patch: Partial<Question>) => void;
  deleteQuestion: (packId: string, questionId: string) => void;
  regenerateQuestion: (packId: string, questionId: string) => void;

  // Analytics
  recordAttempt: (
    packId: string,
    questionId: string,
    correct: boolean,
    timeSpentSec: number
  ) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      packs: [],
      topicMastery: [],
      dailyActivity: [],
      initialized: false,

      initialize: () => {
        if (get().initialized) return;
        set({
          packs: [seedPracticePack],
          topicMastery: seedTopicMastery,
          dailyActivity: seedDailyActivity,
          initialized: true,
        });
      },

      addPack: (pack) =>
        set((state) => ({ packs: [pack, ...state.packs] })),

      updatePack: (id, updates) =>
        set((state) => ({
          packs: state.packs.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        })),

      deletePack: (id) =>
        set((state) => ({
          packs: state.packs.filter((p) => p.id !== id),
        })),

      getPack: (id) => get().packs.find((p) => p.id === id),

      toggleMastered: (packId, questionId) =>
        set((state) => ({
          packs: state.packs.map((p) =>
            p.id === packId
              ? {
                  ...p,
                  questions: p.questions.map((q) =>
                    q.id === questionId ? { ...q, mastered: !q.mastered } : q
                  ),
                  totalMastered: p.questions.filter(
                    (q) => q.id === questionId ? !q.mastered : q.mastered
                  ).length,
                }
              : p
          ),
        })),

      toggleBookmarked: (packId, questionId) =>
        set((state) => ({
          packs: state.packs.map((p) =>
            p.id === packId
              ? {
                  ...p,
                  questions: p.questions.map((q) =>
                    q.id === questionId ? { ...q, bookmarked: !q.bookmarked } : q
                  ),
                }
              : p
          ),
        })),

      updateQuestion: (packId, questionId, patch) =>
        set((state) => ({
          packs: state.packs.map((p) =>
            p.id === packId
              ? {
                  ...p,
                  questions: p.questions.map((q) =>
                    q.id === questionId ? { ...q, ...patch } : q
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        })),

      deleteQuestion: (packId, questionId) =>
        set((state) => ({
          packs: state.packs.map((p) =>
            p.id === packId
              ? {
                  ...p,
                  questions: p.questions
                    .filter((q) => q.id !== questionId)
                    .map((q, i) => ({ ...q, number: i + 1 })),
                }
              : p
          ),
        })),

      regenerateQuestion: (packId, questionId) =>
        set((state) => ({
          packs: state.packs.map((p) =>
            p.id === packId
              ? {
                  ...p,
                  questions: p.questions.map((q) =>
                    q.id === questionId
                      ? {
                          ...q,
                          question: q.question + " — Refined with additional edge cases and constraints.",
                          solution: q.solution + " (Refined solution includes a verification step and a more rigorous justification.)",
                        }
                      : q
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        })),

      recordAttempt: (packId, questionId, correct, timeSpentSec) =>
        set((state) => {
          const today = new Date().toISOString().slice(0, 10);
          const dailyActivity = [...state.dailyActivity];
          const lastDay = dailyActivity[dailyActivity.length - 1];
          if (lastDay && lastDay.date === today) {
            lastDay.questionsAttempted += 1;
            if (correct) lastDay.correct += 1;
          } else {
            dailyActivity.push({
              date: today,
              questionsAttempted: 1,
              correct: correct ? 1 : 0,
            });
          }

          return {
            dailyActivity,
            packs: state.packs.map((p) =>
              p.id === packId
                ? {
                    ...p,
                    questions: p.questions.map((q) =>
                      q.id === questionId ? { ...q, attempted: true, correct } : q
                    ),
                    totalAttempted: p.totalAttempted + 1,
                  }
                : p
            ),
          };
        }),
    }),
    {
      name: "examforge-store-v1",
      version: 1,
    }
  )
);

// =====================================================
// Selectors
// =====================================================
export function selectStrongest(state: AppState): TopicMastery | undefined {
  return [...state.topicMastery].sort((a, b) => b.mastery - a.mastery)[0];
}

export function selectWeakest(state: AppState): TopicMastery | undefined {
  return [...state.topicMastery].sort((a, b) => a.mastery - b.mastery)[0];
}

export function selectOverallStats(state: AppState) {
  const totalQuestionsAttempted = state.dailyActivity.reduce(
    (sum, d) => sum + d.questionsAttempted,
    0
  );
  const totalCorrect = state.dailyActivity.reduce((sum, d) => sum + d.correct, 0);
  const accuracy =
    totalQuestionsAttempted > 0
      ? Math.round((totalCorrect / totalQuestionsAttempted) * 100)
      : 0;
  const totalMastered = state.packs.reduce((sum, p) => sum + p.totalMastered, 0);
  const topicsCovered = state.topicMastery.filter((t) => t.attempted > 0).length;
  const packsCreated = state.packs.length;
  const avgTime = 4.2; // Mock average

  return {
    totalQuestionsAttempted,
    totalCorrect,
    accuracy,
    totalMastered,
    topicsCovered,
    packsCreated,
    avgTime,
  };
}
