import { cn } from "@/lib/utils/cn";
import type { Difficulty, Priority, QuestionType } from "@/lib/types";
import { difficultyLabel, typeLabel } from "@/lib/services/ai/generator";

const difficultyStyles: Record<Difficulty, string> = {
  easy: "bg-success/10 text-success ring-success/20",
  medium: "bg-primary/10 text-primary ring-primary/20",
  hard: "bg-warning/10 text-warning ring-warning/20",
  exam: "bg-destructive/10 text-destructive ring-destructive/20",
};

export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ring-1", difficultyStyles[difficulty], className)}>
      {difficultyLabel[difficulty]}
    </span>
  );
}

const priorityStyles: Record<Priority, string> = {
  critical: "bg-destructive text-destructive-foreground",
  high: "bg-warning text-warning-foreground",
  medium: "bg-primary/15 text-primary",
  low: "bg-muted text-muted-foreground",
};

export function PriorityBadge({ priority, className }: { priority: Priority; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider", priorityStyles[priority], className)}>
      {priority}
    </span>
  );
}

export function TypeBadge({ type, className }: { type: QuestionType; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground", className)}>
      {typeLabel[type]}
    </span>
  );
}