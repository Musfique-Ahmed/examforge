"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Sparkles, BookOpen, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dropzone } from "@/components/upload/dropzone";
import { FileCard } from "@/components/upload/file-card";
import { useWizard } from "../wizard-context";
import { categorizeFile } from "@/lib/services/files/categorize";
import type { UploadedFile, FileCategory } from "@/lib/types";
import { categoryLabel } from "@/lib/services/files/categorize";

export function UploadStep() {
  const { data, updateData, setStep } = useWizard();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const addFiles = (newFiles: File[]) => {
    const mapped: UploadedFile[] = newFiles.map((f) => ({
      id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: f.name,
      size: f.size,
      type: f.type,
      category: categorizeFile(f.name),
      uploadedAt: new Date().toISOString(),
      status: "ready",
    }));
    updateData({ files: [...data.files, ...mapped] });
  };

  const removeFile = (id: string) => {
    updateData({ files: data.files.filter((f) => f.id !== id) });
  };

  const updateCategory = (id: string, category: FileCategory) => {
    updateData({
      files: data.files.map((f) => (f.id === id ? { ...f, category } : f)),
    });
  };

  const lectureCount = data.files.filter((f) => f.category === "lecture").length;
  const practiceCount = data.files.filter(
    (f) => f.category === "practice" || f.category === "past-exam"
  ).length;
  const canContinue = data.files.length > 0;

  if (!hydrated) return null;

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>Add your course materials</CardTitle>
        <CardDescription>
          Upload lectures, notes, practice sheets, past questions, and other
          course resources. ExamForge will distinguish lecture material from
          practice/assessment material automatically.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Dropzone onFilesAdded={addFiles} />

        {data.files.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">
                Uploaded materials ({data.files.length})
              </h3>
              <div className="flex items-center gap-2 text-xs">
                {lectureCount > 0 && (
                  <Badge variant="accent" className="gap-1">
                    <BookOpen className="h-3 w-3" />
                    {lectureCount} lecture
                  </Badge>
                )}
                {practiceCount > 0 && (
                  <Badge variant="warning" className="gap-1">
                    <FileCheck2 className="h-3 w-3" />
                    {practiceCount} practice
                  </Badge>
                )}
              </div>
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {data.files.map((file) => (
                <FileCard
                  key={file.id}
                  file={file}
                  onCategoryChange={(c) => updateCategory(file.id, c)}
                  onRemove={() => removeFile(file.id)}
                />
              ))}
            </div>

            <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3 flex items-start gap-3">
              <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-medium text-foreground">
                  Why we ask you to label these
                </p>
                <p className="text-muted-foreground mt-0.5 leading-relaxed">
                  Lecture material establishes <strong>what was taught</strong>.
                  Practice sheets and past exams establish{" "}
                  <strong>how the instructor asks</strong>. ExamForge uses both
                  to generate original, course-grounded questions.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-2">
          <Button variant="ghost" onClick={() => setStep("course")}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <Button size="lg" disabled={!canContinue} onClick={() => setStep("analysis")}>
            Analyze materials
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}