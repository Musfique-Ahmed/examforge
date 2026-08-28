"use client";

import Link from "next/link";
import { ArrowRight, Library, FileText, Plus } from "lucide-react";
import { useAppStore } from "@/lib/store/use-app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { daysUntil, formatRelativeTime, pluralize } from "@/lib/utils/format";

export function PacksList() {
  const packs = useAppStore((s) => s.packs);

  if (packs.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="rounded-full bg-primary/10 p-4">
            <Library className="h-7 w-7 text-primary" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-semibold">
              No practice packs yet.
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Your next exam starts here. Upload your course materials and let
              ExamForge build your first practice pack.
            </p>
          </div>
          <Button asChild>
            <Link href="/create">
              <Plus className="h-4 w-4" />
              Create Practice Pack
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-serif font-semibold tracking-tight">
            Practice packs
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {packs.length} {packs.length === 1 ? "pack" : "packs"} · sorted by most recent
          </p>
        </div>
        <Button asChild>
          <Link href="/create">
            <Plus className="h-4 w-4" />
            New pack
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {packs.map((pack) => {
          const days = pack.examDate ? daysUntil(pack.examDate) : null;
          return (
            <Card
              key={pack.id}
              className="group transition-all hover:border-primary/30 hover:shadow-soft"
            >
              <CardContent className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-semibold leading-tight text-pretty truncate">
                      {pack.courseName}
                    </h3>
                    {days !== null && days > 0 && days <= 14 && (
                      <Badge variant="accent" className="shrink-0">
                        {days}d left
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {pack.examName}
                    {pack.examDate
                      ? ` · ${new Date(pack.examDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
                      : ""}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <Metric label="Files" value={pack.files.length} />
                  <Metric label="Questions" value={pack.questions.length} />
                  <Metric label="Topics" value={pack.topics.length} />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Mastery</span>
                    <span className="font-medium">{pack.mastery}%</span>
                  </div>
                  <Progress value={pack.mastery} />
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <Badge variant="muted">
                    {pack.totalMastered}/{pack.totalAttempted} mastered
                  </Badge>
                  <Badge variant="outline">{formatRelativeTime(pack.updatedAt)}</Badge>
                </div>

                <Button asChild variant="outline" className="w-full">
                  <Link href={`/practice-packs/${pack.id}`}>
                    Open pack
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-border bg-background p-2">
      <p className="text-lg font-serif font-semibold">{value}</p>
      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}