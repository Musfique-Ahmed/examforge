"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Target, Library, Layers } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useAppStore, selectOverallStats } from "@/lib/store/use-app-store";

const tiles = [
  {
    key: "totalQuestionsAttempted" as const,
    label: "Questions Practiced",
    icon: Target,
    accent: "text-primary",
    sub: "this semester",
  },
  {
    key: "totalMastered" as const,
    label: "Questions Mastered",
    icon: CheckCircle2,
    accent: "text-success",
    sub: "this semester",
  },
  {
    key: "topicsCovered" as const,
    label: "Topics Covered",
    icon: Layers,
    accent: "text-warning",
    sub: "out of 6 topics",
  },
  {
    key: "packsCreated" as const,
    label: "Practice Packs",
    icon: Library,
    accent: "text-foreground",
    sub: "this semester",
  },
];

export function PrepOverview() {
  const stats = useAppStore(useShallow(selectOverallStats));

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold academic-heading">
            Your preparation
          </h2>
          <p className="text-sm text-muted-foreground">
            A snapshot of your study activity.
          </p>
        </div>
        <span className="text-xs text-muted-foreground hidden sm:inline">
          Updated just now
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <motion.div
              key={tile.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-soft"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{tile.label}</p>
                  <p className="text-3xl font-serif font-semibold tracking-tight">
                    {stats[tile.key]}
                  </p>
                </div>
                <div className={`rounded-lg bg-secondary p-2 ${tile.accent}`}>
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{tile.sub}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}