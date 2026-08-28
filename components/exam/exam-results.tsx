"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Target,
  TrendingUp,
  RotateCw,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { ExamResults as Results } from "./exam-runner";
import type { PracticePack } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

interface ExamResultsProps {
  results: Results;
  pack: PracticePack;
  onRetry: () => void;
}

export function ExamResultsView({ results, pack, onRetry }: ExamResultsProps) {
  const accuracy =
    results.totalQuestions > 0
      ? Math.round((results.correctCount / results.totalQuestions) * 100)
      : 0;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const topicRows = Object.entries(results.topicPerformance).sort(
    (a, b) => b[1].total - a[1].total
  );
  const difficultyRows = Object.entries(results.difficultyPerformance);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="overflow-hidden">
            <div className="bg-primary/5 border-b border-border p-6">
              <p className="text-xs text-muted-foreground">{pack.courseName}</p>
              <h1 className="text-2xl font-serif font-semibold tracking-tight">
                Exam complete
              </h1>
            </div>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <StatTile
                  icon={Target}
                  label="Score"
                  value={`${accuracy}%`}
                  accent="text-primary"
                />
                <StatTile
                  icon={CheckCircle2}
                  label="Correct"
                  value={`${results.correctCount}/${results.totalQuestions}`}
                  accent="text-success"
                />
                <StatTile
                  icon={Clock}
                  label="Time used"
                  value={formatTime(results.timeUsedSec)}
                  accent="text-foreground"
                />
                <StatTile
                  icon={XCircle}
                  label="Missed"
                  value={`${results.unansweredCount + results.incorrectCount}`}
                  accent="text-muted-foreground"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Topic performance */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-serif font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Topic performance
            </h2>
            <div className="space-y-3">
              {topicRows.map(([topic, perf]) => {
                const pct = perf.total > 0 ? Math.round((perf.correct / perf.total) * 100) : 0;
                return (
                  <div key={topic}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{topic}</span>
                      <span className="text-xs text-muted-foreground">
                        {perf.correct} / {perf.total} ({pct}%)
                      </span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Difficulty performance */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-serif font-semibold mb-4">Difficulty breakdown</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {difficultyRows.map(([diff, perf]) => {
                const pct = perf.total > 0 ? Math.round((perf.correct / perf.total) * 100) : 0;
                return (
                  <div
                    key={diff}
                    className="rounded-lg border border-border p-3"
                  >
                    <Badge variant="muted" className="capitalize mb-1.5">
                      {diff}
                    </Badge>
                    <p className="text-2xl font-serif font-semibold">{pct}%</p>
                    <p className="text-xs text-muted-foreground">
                      {perf.correct} / {perf.total}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <Button onClick={onRetry} className="gap-1.5">
            <RotateCw className="h-4 w-4" />
            Retry exam
          </Button>
          <Button asChild variant="outline" className="gap-1.5">
            <Link href={`/practice-packs/${pack.id}`}>
              <ArrowLeft className="h-4 w-4" />
              Review solutions
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <Icon className={cn("h-4 w-4 mb-2", accent)} />
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-serif font-semibold">{value}</p>
    </div>
  );
}