"use client";

import { Clock, Sparkles, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DifficultyBadge, TypeBadge, PriorityBadge } from "@/components/question/badges";
import type { Question, Topic } from "@/lib/types";

interface QuestionInfoPanelProps {
  question: Question | undefined;
  topic: Topic | undefined;
}

export function QuestionInfoPanel({ question, topic }: QuestionInfoPanelProps) {
  if (!question) {
    return (
      <Card className="sticky top-32">
        <CardContent className="p-6 text-center space-y-2">
          <Target className="h-8 w-8 text-muted-foreground mx-auto" />
          <p className="text-sm font-medium">Select a question</p>
          <p className="text-xs text-muted-foreground">
            Click any question on the left to view details and related concepts.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-32">
      <CardContent className="p-5 space-y-4">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Question {question.number}
          </p>
          <h3 className="font-serif text-sm font-semibold leading-tight">
            Question details
          </h3>
        </div>

        <Separator />

        <dl className="space-y-3 text-xs">
          <Row label="Difficulty">
            <DifficultyBadge difficulty={question.difficulty} />
          </Row>
          <Row label="Type">
            <TypeBadge type={question.type} />
          </Row>
          <Row label="Priority">
            <PriorityBadge priority={question.priority} />
          </Row>
          {topic && (
            <Row label="Topic">
              <span className="text-sm font-medium">{topic.name}</span>
            </Row>
          )}
          <Row label="Estimated time">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium">
              <Clock className="h-3 w-3" />
              {question.estimatedMinutes} min
            </span>
          </Row>
        </dl>

        {topic && (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Key concepts
              </p>
              <ul className="space-y-1">
                {topic.keyConcepts.slice(0, 4).map((c) => (
                  <li
                    key={c}
                    className="text-xs text-foreground/80 flex items-start gap-1.5"
                  >
                    <Sparkles className="h-3 w-3 text-primary shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {question.tags.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Tags
              </p>
              <div className="flex flex-wrap gap-1">
                {question.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-secondary/40 px-1.5 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}