"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Calendar,
  CheckCircle2,
  Library,
} from "lucide-react";
import { useAppStore } from "@/lib/store/use-app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { daysUntil, formatRelativeTime, pluralize } from "@/lib/utils/format";

export function RecentPacks() {
  const packs = useAppStore((s) => s.packs);

  if (packs.length === 0) {
    return <EmptyPacksState />;
  }

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold academic-heading">
            Recent practice packs
          </h2>
          <p className="text-sm text-muted-foreground">
            Pick up where you left off, or open one to revise.
          </p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href="/practice-packs" className="gap-1">
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {packs.slice(0, 6).map((pack, idx) => (
          <motion.div
            key={pack.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.3 }}
          >
            <PackCard pack={pack} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PackCard({ pack }: { pack: ReturnType<typeof useAppStore.getState>["packs"][number] }) {
  const days = pack.examDate ? daysUntil(pack.examDate) : null;

  return (
    <Card className="group transition-all hover:border-primary/30 hover:shadow-soft-lg">
      <CardContent className="p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-serif text-base font-semibold leading-tight text-pretty truncate">
                {pack.courseName}
              </h3>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {pack.examName}
                {pack.examDate ? ` · ${new Date(pack.examDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : ""}
              </p>
            </div>
            {days !== null && days > 0 && days <= 14 && (
              <Badge variant="accent" className="shrink-0">
                {days}d left
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {pluralize(pack.files.length, "file")}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Library className="h-3 w-3" />
              {pluralize(pack.questions.length, "question")}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatRelativeTime(pack.updatedAt)}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Mastery</span>
            <span className="font-medium">{pack.mastery}%</span>
          </div>
          <Progress value={pack.mastery} />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Badge variant="muted">{pack.topics.length} topics</Badge>
          <Badge variant="outline">Medium → Hard</Badge>
          {pack.totalMastered > 0 && (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3 w-3" />
              {pack.totalMastered} mastered
            </Badge>
          )}
        </div>

        <Button asChild className="w-full" variant="outline">
          <Link href={`/practice-packs/${pack.id}`}>
            Open Practice Pack
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function EmptyPacksState() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="rounded-full bg-primary/10 p-4">
          <Library className="h-7 w-7 text-primary" />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-lg font-semibold">
            No practice packs yet.
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Your next exam starts here. Upload your course materials and let
            ExamForge build your first practice pack in minutes.
          </p>
        </div>
        <Button asChild>
          <Link href="/create">
            Create Practice Pack
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}