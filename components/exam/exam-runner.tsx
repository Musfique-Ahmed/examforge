"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";
import type { PracticePack, Question } from "@/lib/types";

interface ExamRunnerProps {
  pack: PracticePack;
  duration: number; // minutes
  questionCount: number;
  difficulty: "mixed" | "easy" | "medium" | "hard" | "exam";
  onFinish: (results: ExamResults) => void;
  onExit: () => void;
}

export interface ExamResults {
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  timeUsedSec: number;
  totalDurationSec: number;
  topicPerformance: Record<string, { correct: number; total: number }>;
  difficultyPerformance: Record<string, { correct: number; total: number }>;
  answers: Record<string, string>;
  marked: Set<string>;
}

export function ExamRunner({
  pack,
  duration,
  questionCount,
  difficulty,
  onFinish,
  onExit,
}: ExamRunnerProps) {
  const examQuestions = useMemo(() => {
    let pool = [...pack.questions];
    if (difficulty !== "mixed") {
      pool = pool.filter((q) => q.difficulty === difficulty);
      if (pool.length === 0) pool = [...pack.questions];
    }
    // shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, questionCount);
  }, [pack, questionCount, difficulty]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(duration * 60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = () => {
    const totalDuration = duration * 60;
    const timeUsed = totalDuration - timeLeft;
    const topicPerformance: Record<string, { correct: number; total: number }> = {};
    const difficultyPerformance: Record<string, { correct: number; total: number }> = {};
    let correctCount = 0;

    examQuestions.forEach((q) => {
      const userAnswer = answers[q.id];
      const isCorrect = userAnswer?.toLowerCase().trim() === q.answer.toLowerCase().trim();
      if (isCorrect) correctCount++;

      const topic = pack.topics.find((t) => t.id === q.topicId);
      const topicKey = topic?.name ?? "Unknown";
      topicPerformance[topicKey] ??= { correct: 0, total: 0 };
      topicPerformance[topicKey].total += 1;
      if (isCorrect) topicPerformance[topicKey].correct += 1;

      const diffKey = q.difficulty;
      difficultyPerformance[diffKey] ??= { correct: 0, total: 0 };
      difficultyPerformance[diffKey].total += 1;
      if (isCorrect) difficultyPerformance[diffKey].correct += 1;
    });

    onFinish({
      totalQuestions: examQuestions.length,
      correctCount,
      incorrectCount: examQuestions.length - correctCount - Object.keys(answers).filter((id) => answers[id]).length,
      unansweredCount: examQuestions.length - Object.keys(answers).length,
      timeUsedSec: timeUsed,
      totalDurationSec: totalDuration,
      topicPerformance,
      difficultyPerformance,
      answers,
      marked,
    });
  };

  const currentQ = examQuestions[currentIdx];
  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const answeredCount = Object.keys(answers).filter((id) => answers[id]).length;
  const progressPct = (answeredCount / examQuestions.length) * 100;

  const setAnswer = (val: string) => {
    setAnswers((a) => ({ ...a, [currentQ.id]: val }));
  };

  const toggleMarked = () => {
    setMarked((m) => {
      const next = new Set(m);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Exam header */}
      <header className="sticky top-0 z-20 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{pack.courseName}</p>
            <h1 className="text-base font-semibold academic-heading truncate">
              {pack.examName} — Exam Simulation
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-sm font-semibold",
              timeLeft < 60 ? "bg-destructive/10 text-destructive animate-pulse" : "bg-secondary"
            )}>
              <Clock className="h-3.5 w-3.5" />
              {formatTime(timeLeft)}
            </div>
            <Button onClick={handleSubmit} size="sm">
              Submit
            </Button>
          </div>
        </div>
        <Progress value={progressPct} className="h-0.5" />
      </header>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
        {/* Question area */}
        <div className="space-y-5 min-w-0">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Question <strong className="text-foreground">{currentIdx + 1}</strong> of {examQuestions.length}
            </span>
            {marked.has(currentQ.id) && (
              <Badge variant="warning" className="gap-1">
                <Flag className="h-3 w-3" />
                Marked for review
              </Badge>
            )}
          </div>

          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card>
              <CardContent className="p-6 sm:p-8">
                <h2 className="font-serif text-lg sm:text-xl leading-snug text-pretty">
                  {currentQ.question}
                </h2>

                <div className="mt-6">
                  <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Your answer
                  </label>
                  <textarea
                    value={answers[currentQ.id] ?? ""}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows={6}
                    className="mt-2 w-full rounded-md border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    placeholder="Type your answer..."
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={toggleMarked}>
                <Flag
                  className={cn(
                    "h-3.5 w-3.5",
                    marked.has(currentQ.id) && "fill-warning text-warning"
                  )}
                />
              </Button>
              {currentIdx === examQuestions.length - 1 ? (
                <Button onClick={handleSubmit}>Submit exam</Button>
              ) : (
                <Button onClick={() => setCurrentIdx((i) => i + 1)}>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Question nav */}
        <aside>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Navigator
                </p>
                <span className="text-xs text-muted-foreground">
                  {answeredCount}/{examQuestions.length}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {examQuestions.map((q, idx) => {
                  const isAnswered = !!answers[q.id];
                  const isMarked = marked.has(q.id);
                  const isCurrent = idx === currentIdx;

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={cn(
                        "aspect-square rounded-md text-xs font-medium border transition-colors relative",
                        isCurrent
                          ? "border-primary bg-primary text-primary-foreground"
                          : isAnswered
                          ? "border-success/40 bg-success/10 text-success"
                          : "border-border bg-background hover:border-primary/40",
                        isMarked && !isCurrent && "ring-2 ring-warning/40"
                      )}
                    >
                      {idx + 1}
                      {isMarked && (
                        <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-warning" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-1.5 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm border border-primary bg-primary" />
                  Current
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-success/20 border border-success/40" />
                  Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm border border-border bg-background" />
                  Not answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm ring-2 ring-warning/40" />
                  Marked
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}