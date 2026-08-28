"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ListChecks, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/lib/store/use-app-store";
import { ExamRunner, type ExamResults } from "@/components/exam/exam-runner";
import { ExamResultsView } from "@/components/exam/exam-results";

export default function ExamPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const pack = useAppStore((s) => s.packs.find((p) => p.id === params?.id));
  const [duration, setDuration] = useState(30);
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState<"mixed" | "easy" | "medium" | "hard" | "exam">("mixed");
  const [started, setStarted] = useState(false);
  const [results, setResults] = useState<ExamResults | null>(null);

  if (!pack) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <p>Pack not found.</p>
      </div>
    );
  }

  if (results) {
    return (
      <ExamResultsView
        results={results}
        pack={pack}
        onRetry={() => {
          setResults(null);
          setStarted(false);
        }}
      />
    );
  }

  if (started) {
    return (
      <ExamRunner
        pack={pack}
        duration={duration}
        questionCount={questionCount}
        difficulty={difficulty}
        onFinish={setResults}
        onExit={() => setStarted(false)}
      />
    );
  }

  return (
    <div className="flex-1">
      <header className="border-b border-border bg-background/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-xs">
          <Link
            href={`/practice-packs/${pack.id}`}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to {pack.courseName}
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 animate-fade-in">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">
            Exam simulation
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Timed practice with topic labels hidden. Simulates real exam
            conditions to test your breadth and depth.
          </p>
        </div>

        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-3">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Duration
                </Label>
                <Select
                  value={String(duration)}
                  onValueChange={(v) => setDuration(parseInt(v))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                    <SelectItem value="90">90 minutes</SelectItem>
                    <SelectItem value="120">120 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-1.5">
                  <ListChecks className="h-3.5 w-3.5" />
                  Questions
                </Label>
                <Select
                  value={String(questionCount)}
                  onValueChange={(v) => setQuestionCount(parseInt(v))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 questions</SelectItem>
                    <SelectItem value="10">10 questions</SelectItem>
                    <SelectItem value="15">15 questions</SelectItem>
                    <SelectItem value="20">20 questions</SelectItem>
                    <SelectItem value="30">30 questions</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Difficulty</Label>
                <Select
                  value={difficulty}
                  onValueChange={(v) => setDifficulty(v as typeof difficulty)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mixed">Mixed</SelectItem>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                    <SelectItem value="exam">Exam-level</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-4 text-xs text-muted-foreground space-y-1.5">
              <p className="font-medium text-foreground flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-primary" />
                During the exam
              </p>
              <p>• Topic labels will be hidden — focus on the question itself.</p>
              <p>• You can mark questions for review and return to them later.</p>
              <p>• The timer counts down continuously; submit before it expires or it auto-submits.</p>
              <p>• You'll receive detailed solutions and performance breakdown after submission.</p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <Button asChild variant="ghost">
                <Link href={`/practice-packs/${pack.id}`}>
                  <ArrowLeft className="h-4 w-4" />
                  Cancel
                </Link>
              </Button>
              <Button size="lg" onClick={() => setStarted(true)} className="gap-1.5">
                Start exam simulation
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}