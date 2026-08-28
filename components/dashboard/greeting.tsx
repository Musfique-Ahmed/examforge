"use client";

import Link from "next/link";
import { ArrowRight, Upload, Sparkles, BookOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GreetingProps {
  userName?: string;
}

export function Greeting({ userName = "Mushfiq" }: GreetingProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card">
      <div className="paper-grain absolute inset-0 opacity-40" />
      <div className="relative grid gap-8 p-8 sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Exam in 17 days — DBMS Midterm</span>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight text-pretty">
              {greeting}, {userName}.
              <br />
              <span className="text-muted-foreground">
                Ready to prepare smarter?
              </span>
            </h1>
            <p className="text-base text-muted-foreground max-w-lg text-pretty">
              Turn your course materials into targeted exam practice. Upload
              once, study with intention.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg" className="rounded-lg">
              <Link href="/create">
                <Plus className="h-4 w-4" />
                Create Practice Pack
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-lg">
              <Link href="/create?step=upload">
                <Upload className="h-4 w-4" />
                Upload Materials
              </Link>
            </Button>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="relative rounded-xl border border-border bg-background p-5 shadow-soft">
            <div className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-md bg-card px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground border border-border">
              <BookOpen className="h-3 w-3" />
              Recent
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground">Course</p>
                <p className="text-sm font-medium">Database Management Systems</p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
                <div>
                  <p className="text-2xl font-serif font-semibold">30</p>
                  <p className="text-[11px] text-muted-foreground">Questions</p>
                </div>
                <div>
                  <p className="text-2xl font-serif font-semibold">6</p>
                  <p className="text-[11px] text-muted-foreground">Topics</p>
                </div>
                <div>
                  <p className="text-2xl font-serif font-semibold text-success">62%</p>
                  <p className="text-[11px] text-muted-foreground">Mastery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}