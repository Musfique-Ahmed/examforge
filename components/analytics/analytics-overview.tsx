"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Target,
  Clock,
  CheckCircle2,
  Trophy,
  AlertCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
} from "recharts";
import { useShallow } from "zustand/react/shallow";
import {
  useAppStore,
  selectOverallStats,
  selectStrongest,
  selectWeakest,
} from "@/lib/store/use-app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export function AnalyticsOverview() {
  const stats = useAppStore(useShallow(selectOverallStats));
  const strongest = useAppStore(selectStrongest);
  const weakest = useAppStore(selectWeakest);
  const mastery = useAppStore((s) => s.topicMastery);
  const activity = useAppStore((s) => s.dailyActivity);

  return (
    <div className="space-y-6">
      {/* Headline stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <HeadlineTile
          icon={Target}
          label="Questions Attempted"
          value={stats.totalQuestionsAttempted}
          accent="text-primary"
          delay={0}
        />
        <HeadlineTile
          icon={CheckCircle2}
          label="Accuracy"
          value={`${stats.accuracy}%`}
          accent="text-success"
          delay={0.05}
        />
        <HeadlineTile
          icon={Trophy}
          label="Mastered"
          value={stats.totalMastered}
          accent="text-warning"
          delay={0.1}
        />
        <HeadlineTile
          icon={Clock}
          label="Avg Time"
          value={`${stats.avgTime}m`}
          accent="text-foreground"
          delay={0.15}
        />
      </div>

      {/* Strongest / Weakest */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-muted-foreground">Strongest</p>
                <p className="font-serif text-xl font-semibold mt-1">
                  {strongest?.topicName ?? "—"}
                </p>
              </div>
              <Badge variant="success" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                {strongest?.mastery ?? 0}%
              </Badge>
            </div>
            <Progress value={strongest?.mastery ?? 0} className="h-1.5" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-muted-foreground">Needs work</p>
                <p className="font-serif text-xl font-semibold mt-1">
                  {weakest?.topicName ?? "—"}
                </p>
              </div>
              <Badge variant="warning" className="gap-1">
                <AlertCircle className="h-3 w-3" />
                {weakest?.mastery ?? 0}%
              </Badge>
            </div>
            <Progress value={weakest?.mastery ?? 0} className="h-1.5" />
          </CardContent>
        </Card>
      </div>

      {/* Topic mastery chart */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h2 className="font-serif font-semibold">Topic mastery</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Breakdown of mastery percentage per topic.
              </p>
            </div>
          </div>
          <div className="h-[280px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mastery}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DD" vertical={false} />
                <XAxis
                  dataKey="topicName"
                  tick={{ fontSize: 10, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={false}
                  angle={-15}
                  textAnchor="end"
                  height={60}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E8E4DD",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="mastery" radius={[4, 4, 0, 0]}>
                  {mastery.map((m, i) => (
                    <Cell
                      key={i}
                      fill={
                        m.mastery >= 75
                          ? "#16A34A"
                          : m.mastery >= 60
                          ? "#B8651E"
                          : "#D97706"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Activity line chart */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h2 className="font-serif font-semibold">Activity</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Questions attempted per day over the last 30 days.
              </p>
            </div>
          </div>
          <div className="h-[220px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DD" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => new Date(v).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  interval={4}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#6B7280" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E8E4DD",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  labelFormatter={(v) => new Date(v).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                />
                <Line
                  type="monotone"
                  dataKey="questionsAttempted"
                  stroke="#B8651E"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#B8651E" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Detailed topic breakdown */}
      <Card>
        <CardContent className="p-6">
          <h2 className="font-serif font-semibold mb-4">Topic breakdown</h2>
          <div className="space-y-3">
            {mastery.map((m) => {
              const pct = m.mastery;
              const status =
                pct >= 75 ? "Strong" : pct >= 60 ? "Solid" : "Needs work";
              const statusColor =
                pct >= 75
                  ? "bg-success/10 text-success"
                  : pct >= 60
                  ? "bg-primary/10 text-primary"
                  : "bg-warning/10 text-warning";
              return (
                <div
                  key={m.topicId}
                  className="flex items-center gap-4 p-3 rounded-lg border border-border bg-background"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium truncate">
                        {m.topicName}
                      </p>
                      <Badge variant="muted" className={statusColor}>
                        {status}
                      </Badge>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-serif font-semibold">{pct}%</p>
                    <p className="text-[10px] text-muted-foreground">
                      {m.attempted}/{m.total} attempted
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function HeadlineTile({
  icon: Icon,
  label,
  value,
  accent,
  delay,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  accent: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
    >
      <Card className="transition-shadow hover:shadow-soft">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-2xl font-serif font-semibold tracking-tight">
                {value}
              </p>
            </div>
            <div className={`rounded-lg bg-secondary p-2 ${accent}`}>
              <Icon className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}