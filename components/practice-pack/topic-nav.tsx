"use client";

import { useState } from "react";
import { ChevronRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Topic, Question } from "@/lib/types";

interface TopicNavProps {
  topics: Topic[];
  questions: Question[];
  activeTopicId: string | "all";
  onTopicSelect: (id: string) => void;
}

export function TopicNav({
  topics,
  questions,
  activeTopicId,
  onTopicSelect,
}: TopicNavProps) {
  const allCount = questions.length;
  const allMastered = questions.filter((q) => q.mastered).length;

  return (
    <nav className="space-y-1">
      <button
        onClick={() => onTopicSelect("all")}
        className={cn(
          "w-full text-left rounded-md px-3 py-2 transition-colors flex items-center justify-between gap-2",
          activeTopicId === "all"
            ? "bg-primary/10 text-primary"
            : "hover:bg-secondary text-foreground"
        )}
      >
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span className="text-sm font-medium truncate">All questions</span>
        </div>
        <span className="text-xs text-muted-foreground shrink-0">
          {allCount}
        </span>
      </button>

      <div className="pt-3 pb-1 px-1">
        <p className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">
          Topics
        </p>
      </div>

      {topics.map((topic) => {
        const topicQuestions = questions.filter((q) => q.topicId === topic.id);
        const mastered = topicQuestions.filter((q) => q.mastered).length;
        const pct = topicQuestions.length
          ? Math.round((mastered / topicQuestions.length) * 100)
          : 0;
        const active = activeTopicId === topic.id;

        return (
          <button
            key={topic.id}
            onClick={() => onTopicSelect(topic.id)}
            className={cn(
              "w-full text-left rounded-md px-3 py-2 transition-colors group",
              active
                ? "bg-primary/10 text-primary"
                : "hover:bg-secondary text-foreground"
            )}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <ChevronRight
                  className={cn(
                    "h-3 w-3 shrink-0 transition-transform",
                    active && "rotate-90"
                  )}
                />
                <span className="text-sm font-medium truncate">{topic.name}</span>
              </div>
              <Badge variant="muted" className="text-[10px] shrink-0">
                {topicQuestions.length}
              </Badge>
            </div>
            <div className="ml-5 space-y-1">
              <Progress value={pct} className="h-1" />
              <p className="text-[10px] text-muted-foreground">{pct}% mastered</p>
            </div>
          </button>
        );
      })}
    </nav>
  );
}