"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, AlertCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Topbar } from "@/components/shell/topbar";
import { QuestionCard } from "@/components/question/question-card";
import { useAppStore } from "@/lib/store/use-app-store";

export default function TopicDetailPage() {
  const params = useParams<{ id: string; topicId: string }>();
  const pack = useAppStore((s) => s.packs.find((p) => p.id === params?.id));
  const topic = pack?.topics.find((t) => t.id === params?.topicId);
  const questions = pack?.questions.filter((q) => q.topicId === params?.topicId) ?? [];

  if (!pack || !topic) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <p className="font-serif text-lg">Topic not found</p>
      </div>
    );
  }

  const mastered = questions.filter((q) => q.mastered).length;
  const mastery = questions.length ? Math.round((mastered / questions.length) * 100) : 0;

  return (
    <>
      <Topbar title={topic.name} subtitle={`${pack.courseName} · ${pack.examName}`} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex items-center gap-2 text-xs">
            <Link
              href={`/practice-packs/${pack.id}`}
              className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft className="h-3 w-3" />
              Back to {pack.courseName}
            </Link>
          </div>

          <Card>
            <CardContent className="p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 min-w-0">
                  <Badge variant="muted" className="capitalize">
                    {topic.importance} priority
                  </Badge>
                  <h1 className="text-3xl font-serif font-semibold tracking-tight">
                    {topic.name}
                  </h1>
                  <p className="text-sm text-muted-foreground max-w-xl text-pretty">
                    {topic.description}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-3xl font-serif font-semibold">{mastery}%</p>
                  <p className="text-xs text-muted-foreground">
                    {mastered}/{questions.length} mastered
                  </p>
                </div>
              </div>

              <Progress value={mastery} />

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Key concepts
                  </p>
                  <ul className="space-y-1.5">
                    {topic.keyConcepts.map((c) => (
                      <li
                        key={c}
                        className="text-sm flex items-start gap-2"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Common mistakes
                  </p>
                  <ul className="space-y-1.5">
                    {topic.commonMistakes.map((m) => (
                      <li
                        key={m}
                        className="text-sm flex items-start gap-2 text-pretty"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-semibold academic-heading">
                Questions on {topic.name}
              </h2>
              <Badge variant="muted">{questions.length} total</Badge>
            </div>

            <Separator />

            <div className="space-y-3">
              {questions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  topic={topic}
                  packId={pack.id}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <Button asChild variant="outline" size="sm">
              <Link href={`/practice-packs/${pack.id}/exam`}>
                <Sparkles className="h-3.5 w-3.5" />
                Practice this topic in exam mode
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}