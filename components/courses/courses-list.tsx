"use client";

import Link from "next/link";
import { BookOpen, ArrowRight, Plus, Calendar } from "lucide-react";
import { useAppStore } from "@/lib/store/use-app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { daysUntil, pluralize } from "@/lib/utils/format";

export function CoursesList() {
  const packs = useAppStore((s) => s.packs);

  // group packs by course
  const courses = packs.reduce<Record<string, typeof packs[number][]>>((acc, pack) => {
    const key = pack.courseName;
    if (!acc[key]) acc[key] = [];
    acc[key].push(pack);
    return acc;
  }, {});

  const courseList = Object.entries(courses);

  if (courseList.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="rounded-full bg-primary/10 p-4">
            <BookOpen className="h-7 w-7 text-primary" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-semibold">No courses yet.</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Build your first practice pack and it will appear here as a course.
            </p>
          </div>
          <Button asChild>
            <Link href="/create">
              <Plus className="h-4 w-4" />
              Create your first course
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-serif font-semibold tracking-tight">
          My courses
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {courseList.length} {courseList.length === 1 ? "course" : "courses"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courseList.map(([name, coursePacks]) => {
          const totalQuestions = coursePacks.reduce(
            (s, p) => s + p.questions.length,
            0
          );
          const avgMastery = Math.round(
            coursePacks.reduce((s, p) => s + p.mastery, 0) / coursePacks.length
          );
          const latest = coursePacks[0];
          const days = latest.examDate ? daysUntil(latest.examDate) : null;

          return (
            <Card
              key={name}
              className="group transition-all hover:border-primary/30 hover:shadow-soft"
            >
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-base font-semibold leading-tight text-pretty truncate">
                      {name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {coursePacks.length} {coursePacks.length === 1 ? "pack" : "packs"} · {totalQuestions} questions
                    </p>
                  </div>
                </div>

                {days !== null && days > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">Next exam in</span>
                    <Badge variant={days <= 7 ? "destructive" : days <= 14 ? "warning" : "muted"}>
                      {days} {days === 1 ? "day" : "days"}
                    </Badge>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Avg mastery</span>
                    <span className="font-medium">{avgMastery}%</span>
                  </div>
                  <Progress value={avgMastery} />
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {coursePacks.slice(0, 3).map((p) => (
                    <Badge key={p.id} variant="muted" className="font-normal">
                      {p.examName}
                    </Badge>
                  ))}
                </div>

                <Button asChild variant="outline" className="w-full">
                  <Link href={`/practice-packs/${latest.id}`}>
                    Open latest pack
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