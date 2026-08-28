"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Sparkles,
  Clock,
  TrendingUp,
  Bookmark,
} from "lucide-react";
import { useAppStore } from "@/lib/store/use-app-store";
import { Card, CardContent } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils/format";

const items = [
  {
    icon: CheckCircle2,
    color: "text-success",
    bg: "bg-success/10",
    title: "Marked Q12 as mastered",
    subtitle: "Normalization · Analytical · Hard",
    time: "2h ago",
  },
  {
    icon: TrendingUp,
    color: "text-primary",
    bg: "bg-primary/10",
    title: "SQL topic reached 88% mastery",
    subtitle: "Strongest topic this week",
    time: "Yesterday",
  },
  {
    icon: Sparkles,
    color: "text-warning",
    bg: "bg-warning/10",
    title: "Generated 30 practice questions",
    subtitle: "DBMS Midterm · Mixed difficulty",
    time: "2 days ago",
  },
  {
    icon: Bookmark,
    color: "text-foreground",
    bg: "bg-secondary",
    title: "Bookmarked 4 questions",
    subtitle: "For final revision pass",
    time: "3 days ago",
  },
  {
    icon: Clock,
    color: "text-muted-foreground",
    bg: "bg-muted",
    title: "Started exam simulation",
    subtitle: "10 questions · 30 minutes · Hard",
    time: "5 days ago",
  },
];

export function ActivityFeed() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold academic-heading">
          Recent activity
        </h2>
        <p className="text-sm text-muted-foreground">
          What you've been working on.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                  className="flex items-start gap-3 p-4 hover:bg-secondary/30 transition-colors"
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.bg}`}
                  >
                    <Icon className={`h-4 w-4 ${item.color}`} strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0 pt-0.5">
                    {item.time}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}