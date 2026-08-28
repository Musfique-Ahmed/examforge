"use client";

import { Calendar, Pencil, RefreshCw, Share2, Download, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PracticePack } from "@/lib/types";
import { daysUntil, formatDate } from "@/lib/utils/format";

interface PackHeaderProps {
  pack: PracticePack;
  onExportPDF: () => void;
}

export function PackHeader({ pack, onExportPDF }: PackHeaderProps) {
  const days = pack.examDate ? daysUntil(pack.examDate) : null;

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
      <div className="py-4 space-y-3">
        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/practice-packs"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Practice Packs
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground">{pack.courseName}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-serif font-semibold tracking-tight text-pretty">
                {pack.courseName}
              </h1>
              {days !== null && days > 0 && (
                <Badge
                  variant={days <= 7 ? "destructive" : days <= 14 ? "warning" : "muted"}
                  className="gap-1"
                >
                  <Calendar className="h-3 w-3" />
                  {days} days until {pack.examName}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {pack.examName}
              {pack.examDate ? ` · ${formatDate(pack.examDate)}` : ""}
              {pack.instructor ? ` · ${pack.instructor}` : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Pencil className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Regenerate</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button size="sm" onClick={onExportPDF} className="gap-1.5">
              <Download className="h-3.5 w-3.5" />
              Export PDF
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}