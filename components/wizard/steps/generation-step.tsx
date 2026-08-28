"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Sparkles, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useWizard } from "../wizard-context";
import { useAppStore } from "@/lib/store/use-app-store";
import { aiProvider } from "@/lib/services/ai";
import { cn } from "@/lib/utils/cn";

interface StageState {
  stage: string;
  message: string;
  percent: number;
  status: "pending" | "in-progress" | "complete";
}

export function GenerationStep() {
  const { data, setStep, reset } = useWizard();
  const router = useRouter();
  const addPack = useAppStore((s) => s.addPack);
  const [stages, setStages] = useState<StageState[]>([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const collected: StageState[] = [];
      for await (const update of aiProvider.generateQuestions(
        data.spec,
        data.courseName
      )) {
        if (cancelled) return;
        collected.push({ ...update, status: "complete" });
        setStages([...collected]);
        setCurrentMessage(update.message);
        setProgress(update.percent);
      }

      // Build the actual questions
      const questions = await aiProvider.buildQuestions(data.spec, data.courseName);
      if (cancelled) return;

      // Create the pack
      const packId = `pack-${Date.now()}`;
      addPack({
        id: packId,
        courseName: data.courseName,
        examName: data.examName,
        examDate: data.examDate || undefined,
        instructor: data.instructor || undefined,
        topics: data.analysis?.topics ?? [],
        questions,
        files: data.files,
        analysis: data.analysis!,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        mastery: 0,
        totalAttempted: 0,
        totalMastered: 0,
      });

      setDone(true);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [data, addPack]);

  return (
    <div className="space-y-6 animate-fade-in">
      <Card>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-2 text-center max-w-md mx-auto">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              {done ? (
                <Check className="h-6 w-6 text-success" strokeWidth={2.5} />
              ) : (
                <Sparkles className="h-6 w-6 text-primary animate-pulse" />
              )}
            </div>
            <h2 className="text-2xl font-serif font-semibold tracking-tight">
              {done ? "Practice pack ready" : "Building your practice pack"}
            </h2>
            <p className="text-sm text-muted-foreground min-h-[2.5rem]">
              {done
                ? `We've created a ${data.spec.questionCount}-question pack for ${data.courseName}.`
                : currentMessage || "Generating your questions..."}
            </p>
          </div>

          <Progress value={progress} className="h-1.5" />

          {!done && (
            <ul className="space-y-2 max-w-xl mx-auto">
              {[
                "Course scope analyzed",
                "High-priority topics identified",
                "Question patterns analyzed",
                "Questions generated",
                "Detailed solutions written",
                "Final verification",
              ].map((label, idx) => {
                const stageProgress = (progress / 100) * 6;
                const state: "complete" | "in-progress" | "pending" =
                  idx < stageProgress
                    ? "complete"
                    : idx === Math.floor(stageProgress)
                    ? "in-progress"
                    : "pending";

                return (
                  <li
                    key={label}
                    className={cn(
                      "flex items-center gap-3 text-sm transition-colors",
                      state === "pending" ? "text-muted-foreground" : "text-foreground"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full",
                        state === "complete" && "bg-success text-success-foreground",
                        state === "in-progress" && "bg-primary text-primary-foreground",
                        state === "pending" && "border border-border bg-card"
                      )}
                    >
                      {state === "complete" ? (
                        <Check className="h-3 w-3" strokeWidth={3} />
                      ) : state === "in-progress" ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : null}
                    </div>
                    {label}
                  </li>
                );
              })}
            </ul>
          )}

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
            >
              <Button
                size="lg"
                onClick={() => {
                  router.push("/practice-packs");
                  reset();
                  setStep("course");
                }}
              >
                View all packs
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  // open most recent pack
                  const { packs } = useAppStore.getState();
                  const newest = packs[0];
                  if (newest) {
                    router.push(`/practice-packs/${newest.id}`);
                    reset();
                    setStep("course");
                  }
                }}
              >
                Open new pack
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}