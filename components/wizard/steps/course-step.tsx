"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useWizard } from "../wizard-context";

export function CourseStep() {
  const { data, updateData, setStep } = useWizard();

  const valid = data.courseName.trim().length > 1 && data.examName.trim().length > 0;

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>Course setup</CardTitle>
        <CardDescription>
          Tell us about your course. We'll use this to ground your practice pack.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="courseName">
              Course name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="courseName"
              placeholder="e.g., Database Management Systems"
              value={data.courseName}
              onChange={(e) => updateData({ courseName: e.target.value })}
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="examName">
              Exam name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="examName"
              placeholder="e.g., Midterm, Final, Quiz 2"
              value={data.examName}
              onChange={(e) => updateData({ examName: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="examDate">Exam date <span className="text-muted-foreground text-xs font-normal">(optional)</span></Label>
            <Input
              id="examDate"
              type="date"
              value={data.examDate}
              onChange={(e) => updateData({ examDate: e.target.value })}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="instructor">
              Instructor <span className="text-muted-foreground text-xs font-normal">(optional)</span>
            </Label>
            <Input
              id="instructor"
              placeholder="e.g., Dr. S. Akhtar"
              value={data.instructor}
              onChange={(e) => updateData({ instructor: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            size="lg"
            disabled={!valid}
            onClick={() => setStep("upload")}
          >
            Continue to materials
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}