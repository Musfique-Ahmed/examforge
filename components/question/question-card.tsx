"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Bookmark,
  CheckCircle2,
  Sparkles,
  Pencil,
  Trash2,
  RefreshCw,
  Lightbulb,
  AlertCircle,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store/use-app-store";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils/cn";
import type { Question, Topic } from "@/lib/types";
import {
  DifficultyBadge,
  PriorityBadge,
  TypeBadge,
} from "./badges";

interface QuestionCardProps {
  question: Question;
  topic: Topic | undefined;
  packId: string;
  hideTopic?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onSelect?: () => void;
  selected?: boolean;
}

export function QuestionCard({
  question,
  topic,
  packId,
  hideTopic,
  onEdit,
  onDelete,
  onSelect,
  selected,
}: QuestionCardProps) {
  const [showSolution, setShowSolution] = useState(false);
  const toggleMastered = useAppStore((s) => s.toggleMastered);
  const toggleBookmarked = useAppStore((s) => s.toggleBookmarked);
  const regenerateQuestion = useAppStore((s) => s.regenerateQuestion);
  const { toast } = useToast();

  const handleMastered = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleMastered(packId, question.id);
    toast({
      title: question.mastered ? "Removed from mastered" : "Marked as mastered",
      variant: "success",
    });
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleBookmarked(packId, question.id);
  };

  const handleRegenerate = (e: React.MouseEvent) => {
    e.stopPropagation();
    regenerateQuestion(packId, question.id);
    toast({ title: "Question refined", description: "Generated with additional edge cases.", variant: "success" });
  };

  const isCritical = question.priority === "critical";

  return (
    <article
      onClick={onSelect}
      className={cn(
        "group rounded-xl border bg-card transition-all",
        selected
          ? "border-primary shadow-soft-lg"
          : "border-border hover:border-primary/30 hover:shadow-soft",
        isCritical && "ring-1 ring-warning/30"
      )}
    >
      <div className="p-5 sm:p-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            {isCritical && (
              <span className="inline-flex items-center gap-1 rounded-md bg-warning/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-warning">
                <Sparkles className="h-3 w-3" />
                Very important
              </span>
            )}
            <PriorityBadge priority={question.priority} />
            <DifficultyBadge difficulty={question.difficulty} />
            {!hideTopic && topic && (
              <TypeBadge type={question.type} />
            )}
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Question {question.number}
            </span>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleBookmark}
              aria-label="Bookmark"
            >
              <Bookmark
                className={cn(
                  "h-3.5 w-3.5",
                  question.bookmarked
                    ? "fill-primary text-primary"
                    : "text-muted-foreground"
                )}
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={onEdit}
              aria-label="Edit"
            >
              <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleRegenerate}
              aria-label="Regenerate"
            >
              <RefreshCw className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.();
              }}
              aria-label="Delete"
            >
              <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* Question body */}
        <h3 className="font-serif text-base sm:text-lg leading-snug text-pretty">
          {question.question}
        </h3>

        {!hideTopic && topic && (
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">Topic:</span>
            <Badge variant="muted" className="font-normal">
              {topic.name}
            </Badge>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">
              ~{question.estimatedMinutes} min
            </span>
          </div>
        )}

        {/* Action row */}
        <div className="mt-5 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setShowSolution(!showSolution);
            }}
            className="gap-1.5"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                showSolution && "rotate-180"
              )}
            />
            {showSolution ? "Hide solution" : "Show solution"}
          </Button>

          <Button
            variant={question.mastered ? "default" : "outline"}
            size="sm"
            onClick={handleMastered}
            className="gap-1.5"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {question.mastered ? "Mastered" : "Mark as mastered"}
          </Button>
        </div>

        {/* Solution reveal */}
        <AnimatePresence initial={false}>
          {showSolution && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-4 border-t border-border pt-5">
                <SolutionSection
                  icon={<Lightbulb className="h-4 w-4" />}
                  title="Detailed solution"
                  content={question.solution}
                  accent="text-primary"
                />
                <SolutionSection
                  icon={<Target className="h-4 w-4" />}
                  title="How to approach"
                  content={question.howToApproach}
                  accent="text-foreground"
                />
                <SolutionSection
                  icon={<AlertCircle className="h-4 w-4" />}
                  title="Common mistake"
                  content={question.commonMistake}
                  accent="text-warning"
                />
                <SolutionSection
                  icon={<Sparkles className="h-4 w-4" />}
                  title="Exam tip"
                  content={question.examTip}
                  accent="text-success"
                />
                <div className="rounded-lg border border-border bg-secondary/40 p-3">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mb-1">
                    Answer
                  </p>
                  <p className="text-sm font-medium">{question.answer}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

function SolutionSection({
  icon,
  title,
  content,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
  accent: string;
}) {
  return (
    <div>
      <div className={cn("flex items-center gap-2 mb-1.5", accent)}>
        {icon}
        <h4 className="text-[11px] font-semibold uppercase tracking-wider">
          {title}
        </h4>
      </div>
      <p className="text-sm text-foreground/85 leading-relaxed text-pretty">
        {content}
      </p>
    </div>
  );
}