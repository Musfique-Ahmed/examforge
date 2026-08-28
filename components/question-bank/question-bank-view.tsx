"use client";

import { useState, useMemo } from "react";
import { Database, Search } from "lucide-react";
import { useAppStore } from "@/lib/store/use-app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QuestionCard } from "@/components/question/question-card";
import type { Difficulty } from "@/lib/types";

export function QuestionBankView() {
  const packs = useAppStore((s) => s.packs);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | Difficulty>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");

  const allQuestions = useMemo(() => {
    return packs.flatMap((p) =>
      p.questions.map((q) => ({ ...q, packId: p.id }))
    );
  }, [packs]);

  const allTopics = useMemo(() => {
    const map = new Map<string, string>();
    packs.forEach((p) =>
      p.topics.forEach((t) => map.set(t.id, t.name))
    );
    return Array.from(map.entries());
  }, [packs]);

  const filtered = useMemo(() => {
    return allQuestions.filter((q) => {
      const matchesSearch =
        search.length === 0 ||
        q.question.toLowerCase().includes(search.toLowerCase());
      const matchesDifficulty =
        difficultyFilter === "all" || q.difficulty === difficultyFilter;
      const matchesTopic =
        topicFilter === "all" || q.topicId === topicFilter;
      return matchesSearch && matchesDifficulty && matchesTopic;
    });
  }, [allQuestions, search, difficultyFilter, topicFilter]);

  if (allQuestions.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="rounded-full bg-primary/10 p-4">
            <Database className="h-7 w-7 text-primary" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-semibold">
              Question bank is empty
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Questions from all your practice packs will appear here.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-serif font-semibold tracking-tight">
            Question bank
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {allQuestions.length} questions across {packs.length} {packs.length === 1 ? "pack" : "packs"}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={difficultyFilter}
          onValueChange={(v) => setDifficultyFilter(v as "all" | Difficulty)}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All difficulties</SelectItem>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
            <SelectItem value="exam">Exam-level</SelectItem>
          </SelectContent>
        </Select>
        <Select value={topicFilter} onValueChange={setTopicFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All topics</SelectItem>
            {allTopics.map(([id, name]) => (
              <SelectItem key={id} value={id}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-sm text-muted-foreground">
                No questions match your filters.
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">
              Showing {filtered.length} of {allQuestions.length}
            </p>
            {filtered.map((q) => {
              const pack = packs.find((p) => p.id === q.packId);
              const topic = pack?.topics.find((t) => t.id === q.topicId);
              return (
                <QuestionCard
                  key={q.id}
                  question={q}
                  topic={topic}
                  packId={q.packId}
                />
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}