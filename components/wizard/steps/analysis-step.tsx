"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Loader2,
  BookOpen,
  Layers,
  Sigma,
  Sparkles,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useWizard } from "../wizard-context";
import { analysisStages } from "../stages";
import type { AnalysisStage, Topic, AnalysisResult } from "@/lib/types";
import { seedTopics } from "@/lib/data/seed";
import { cn } from "@/lib/utils/cn";

const stageDurations = [600, 900, 700, 1100, 1300, 900];

export function AnalysisStep() {
  const { data, setStep } = useWizard();
  const [stages, setStages] = useState<AnalysisStage[]>(
    analysisStages.map((s) => ({ ...s, status: "pending" as const }))
  );
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;

    const tick = () => {
      if (cancelled) return;
      if (i >= analysisStages.length) {
        // finalize
        const lectureCount = data.files.filter(
          (f) => f.category === "lecture"
        ).length;
        const detected: AnalysisResult = {
          hasLectureMaterial: lectureCount > 0,
          topics: seedTopics,
          formulaCount: 23,
          questionPatterns: 7,
          difficultyCurve: "Easy → Medium → Hard",
          estimatedCoverage: 92,
          detectedAt: new Date().toISOString(),
        };
        setAnalysis(detected);
        setOverallProgress(100);
        return;
      }

      // start stage
      setStages((prev) =>
        prev.map((s, idx) =>
          idx === i ? { ...s, status: "in-progress" } : s
        )
      );

      timer = setTimeout(() => {
        if (cancelled) return;
        setStages((prev) =>
          prev.map((s, idx) => (idx === i ? { ...s, status: "complete" } : s))
        );
        setOverallProgress(Math.round(((i + 1) / analysisStages.length) * 100));
        i++;
        tick();
      }, stageDurations[i]);
    };

    tick();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [data.files]);

  return (
    <div className="space-y-6 animate-fade-in">
      {!analysis ? (
        <Card>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2 text-center max-w-md mx-auto">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary animate-pulse" />
              </div>
              <h2 className="text-2xl font-serif font-semibold tracking-tight">
                Analyzing your course
              </h2>
              <p className="text-sm text-muted-foreground">
                ExamForge is reading your materials and identifying the
                concepts most likely to appear on your exam.
              </p>
            </div>

            <Progress value={overallProgress} className="h-1.5" />

            <ul className="space-y-3 max-w-xl mx-auto">
              {stages.map((stage, idx) => (
                <StageItem key={stage.id} stage={stage} idx={idx} />
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : (
        <AnalysisSummary
          analysis={analysis}
          onContinue={() => setStep("settings")}
        />
      )}
    </div>
  );
}

function StageItem({ stage, idx }: { stage: AnalysisStage; idx: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.04 }}
      className="flex items-start gap-3"
    >
      <div
        className={cn(
          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors",
          stage.status === "complete" && "bg-success text-success-foreground",
          stage.status === "in-progress" && "bg-primary text-primary-foreground",
          stage.status === "pending" && "border border-border bg-card text-muted-foreground"
        )}
      >
        {stage.status === "complete" ? (
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        ) : stage.status === "in-progress" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <span className="text-[10px]">{idx + 1}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-medium transition-colors",
            stage.status === "pending" ? "text-muted-foreground" : "text-foreground"
          )}
        >
          {stage.label}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{stage.description}</p>
      </div>
    </motion.li>
  );
}

function AnalysisSummary({
  analysis,
  onContinue,
}: {
  analysis: AnalysisResult;
  onContinue: () => void;
}) {
  const highPriorityCount = analysis.topics.filter(
    (t) => t.importance === "critical" || t.importance === "high"
  ).length;
  const lecturePresent = analysis.hasLectureMaterial;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <Card>
        <CardContent className="p-6 space-y-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="success" className="gap-1">
                <Check className="h-3 w-3" />
                Analysis complete
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(analysis.detectedAt).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            <h2 className="text-2xl font-serif font-semibold tracking-tight">
              Analysis summary
            </h2>
          </div>

          {/* Confidence banner */}
          <div
            className={cn(
              "rounded-lg border p-4 flex items-start gap-3",
              lecturePresent
                ? "border-success/30 bg-success/5"
                : "border-warning/30 bg-warning/5"
            )}
          >
            {lecturePresent ? (
              <BookOpen className="h-5 w-5 text-success shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            )}
            <div className="text-sm">
              {lecturePresent ? (
                <>
                  <p className="font-medium">
                    Course content grounded in lecture materials.
                  </p>
                  <p className="text-muted-foreground mt-0.5">
                    Topic importance is inferred from slides + practice sheets.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium">Lecture materials not detected.</p>
                  <p className="text-muted-foreground mt-0.5">
                    Topics are inferred from the practice and assessment
                    materials you provided.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatTile
              icon={Layers}
              label="Course coverage"
              value={`${analysis.topics.length} topics`}
              accent="text-primary"
            />
            <StatTile
              icon={Sparkles}
              label="High priority"
              value={`${highPriorityCount} topics`}
              accent="text-warning"
            />
            <StatTile
              icon={Sigma}
              label="Formulas"
              value={`${analysis.formulaCount} identified`}
              accent="text-foreground"
            />
            <StatTile
              icon={BookOpen}
              label="Question patterns"
              value={`${analysis.questionPatterns} detected`}
              accent="text-foreground"
            />
          </div>

          <div className="rounded-lg border border-border bg-background p-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Difficulty curve</span>
              <span className="font-medium">{analysis.difficultyCurve}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-muted-foreground">Estimated coverage</span>
              <span className="font-medium">{analysis.estimatedCoverage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topics list */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold academic-heading mb-1">Detected topics</h3>
          <p className="text-sm text-muted-foreground mb-5">
            Ranked by importance and frequency across your materials.
          </p>
          <div className="space-y-2">
            {analysis.topics.map((t, idx) => (
              <TopicRow key={t.id} topic={t} idx={idx} />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button size="lg" onClick={onContinue}>
          Continue to settings
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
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
      <p className="mt-1 text-lg font-serif font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}

function TopicRow({ topic, idx }: { topic: Topic; idx: number }) {
  const importanceColor = {
    critical: "bg-destructive/10 text-destructive ring-destructive/20",
    high: "bg-warning/10 text-warning ring-warning/20",
    medium: "bg-primary/10 text-primary ring-primary/20",
    low: "bg-muted text-muted-foreground ring-border",
  }[topic.importance];

  const confidenceColor = {
    confirmed: "bg-success/10 text-success",
    inferred: "bg-warning/10 text-warning",
    uncertain: "bg-muted text-muted-foreground",
  }[topic.confidence];

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-3 hover:border-primary/30 transition-colors">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium">
        {idx + 1}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{topic.name}</p>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={cn(
              "text-[10px] font-medium px-1.5 py-0.5 rounded ring-1",
              importanceColor
            )}
          >
            {topic.importance}
          </span>
          <span
            className={cn(
              "text-[10px] font-medium px-1.5 py-0.5 rounded",
              confidenceColor
            )}
          >
            {topic.confidence}
          </span>
        </div>
      </div>
      <div className="hidden sm:block text-right">
        <p className="text-xs text-muted-foreground">Frequency</p>
        <p className="text-sm font-medium">{topic.questionFrequency}%</p>
      </div>
    </div>
  );
}