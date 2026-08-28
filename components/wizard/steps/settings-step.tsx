"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import { useWizard } from "../wizard-context";
import type { Difficulty, QuestionType, GenerationSpec } from "@/lib/types";

const questionCounts = [20, 30, 40, 50] as const;
const difficulties: (Difficulty | "mixed")[] = [
  "easy",
  "medium",
  "hard",
  "exam",
  "mixed",
];
const typeOptions: { id: QuestionType; label: string }[] = [
  { id: "conceptual", label: "Conceptual" },
  { id: "numerical", label: "Numerical" },
  { id: "application", label: "Application" },
  { id: "analytical", label: "Analytical" },
  { id: "comparison", label: "Comparison" },
  { id: "scenario", label: "Scenario-based" },
];
const solutionDetails: GenerationSpec["solutionDetail"][] = [
  "concise",
  "detailed",
  "very-detailed",
];

export function SettingsStep() {
  const { data, setSpec, setStep } = useWizard();
  const spec = data.spec;

  const toggleType = (t: QuestionType) => {
    const next = spec.types.includes(t)
      ? spec.types.filter((x) => x !== t)
      : [...spec.types, t];
    setSpec({ ...spec, types: next });
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>Customize your practice pack</CardTitle>
        <CardDescription>
          Adjust the volume, difficulty, and style to match how you'll be tested.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-7">
        {/* Question count */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Number of questions</Label>
            <span className="text-xs text-muted-foreground">Default: 30</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {questionCounts.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setSpec({ ...spec, questionCount: n })}
                className={cn(
                  "h-10 px-4 rounded-md border text-sm font-medium transition-all",
                  spec.questionCount === n
                    ? "border-primary bg-primary text-primary-foreground shadow-soft-sm"
                    : "border-border bg-card hover:border-primary/40"
                )}
              >
                {n}
              </button>
            ))}
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={5}
                max={100}
                value={spec.questionCount}
                onChange={(e) =>
                  setSpec({ ...spec, questionCount: parseInt(e.target.value) || 30 })
                }
                className="h-10 w-24"
                placeholder="Custom"
              />
              <span className="text-xs text-muted-foreground">custom</span>
            </div>
          </div>
        </section>

        {/* Difficulty */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Difficulty</Label>
            <span className="text-xs text-muted-foreground">Default: Mixed</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setSpec({ ...spec, difficulty: d })}
                className={cn(
                  "h-10 px-4 rounded-md border text-sm font-medium capitalize transition-all",
                  spec.difficulty === d
                    ? "border-primary bg-primary text-primary-foreground shadow-soft-sm"
                    : "border-border bg-card hover:border-primary/40"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </section>

        {/* Question types */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Question types</Label>
            <span className="text-xs text-muted-foreground">
              {spec.types.length} selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {typeOptions.map((t) => {
              const selected = spec.types.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleType(t.id)}
                  className={cn(
                    "h-9 px-3 rounded-md border text-sm transition-all",
                    selected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card hover:border-primary/40"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Coverage */}
        <section className="space-y-3">
          <Label>Coverage</Label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: "all" as const, label: "All topics", desc: "Across every detected topic" },
              { id: "high-priority" as const, label: "High-priority only", desc: "Focus on critical + high topics" },
              { id: "custom" as const, label: "Custom", desc: "Pick topics manually" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSpec({ ...spec, coverage: c.id })}
                className={cn(
                  "text-left rounded-lg border p-3 transition-all",
                  spec.coverage === c.id
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/40"
                )}
              >
                <p className="text-sm font-medium">{c.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Solution detail */}
        <section className="space-y-3">
          <Label>Solution detail</Label>
          <div className="flex flex-wrap gap-2">
            {solutionDetails.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpec({ ...spec, solutionDetail: s })}
                className={cn(
                  "h-10 px-4 rounded-md border text-sm font-medium capitalize transition-all",
                  spec.solutionDetail === s
                    ? "border-primary bg-primary text-primary-foreground shadow-soft-sm"
                    : "border-border bg-card hover:border-primary/40"
                )}
              >
                {s.replace("-", " ")}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Detailed solutions include approach, common mistakes, and exam tips.
          </p>
        </section>

        {/* Summary chip */}
        <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3 flex flex-wrap gap-2 items-center text-xs">
          <span className="font-medium text-primary">Selected:</span>
          <Badge variant="outline">{spec.questionCount} questions</Badge>
          <Badge variant="outline" className="capitalize">
            {spec.difficulty}
          </Badge>
          <Badge variant="outline">{spec.types.length} types</Badge>
          <Badge variant="outline" className="capitalize">
            {spec.coverage.replace("-", " ")}
          </Badge>
          <Badge variant="outline" className="capitalize">
            {spec.solutionDetail.replace("-", " ")} solutions
          </Badge>
        </div>

        <div className="flex justify-between pt-2">
          <Button variant="ghost" onClick={() => setStep("analysis")}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <Button
            size="lg"
            disabled={spec.types.length === 0}
            onClick={() => setStep("generation")}
          >
            Generate Practice Pack
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}