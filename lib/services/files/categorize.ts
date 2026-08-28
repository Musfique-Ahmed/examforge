import type { FileCategory } from "../../types";

// Heuristic categorization based on filename patterns
export function categorizeFile(filename: string): FileCategory {
  const lower = filename.toLowerCase();

  if (/slide|lecture|chapter|module|week|unit|notes?\.|study/i.test(lower)) {
    return "lecture";
  }
  if (/ps|practice[-_ ]?sheet|worksheet|exercise|homework|assignment/i.test(lower)) {
    return "practice";
  }
  if (/exam|past[-_ ]?paper|midterm|final|test[-_ ]?\d|previous[-_ ]?year/i.test(lower)) {
    return "past-exam";
  }
  if (/note|summary|cheat[-_ ]?sheet|revision/i.test(lower)) {
    return "notes";
  }
  return "other";
}

export const categoryLabel: Record<FileCategory, string> = {
  lecture: "Lecture",
  practice: "Practice",
  "past-exam": "Past Exam",
  notes: "Notes",
  other: "Other",
};

export const categoryColor: Record<FileCategory, string> = {
  lecture: "bg-primary/10 text-primary ring-primary/20",
  practice: "bg-warning/10 text-warning ring-warning/20",
  "past-exam": "bg-destructive/10 text-destructive ring-destructive/20",
  notes: "bg-success/10 text-success ring-success/20",
  other: "bg-muted text-muted-foreground ring-border",
};
