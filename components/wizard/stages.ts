import type { AnalysisStage, GenerationProgress } from "@/lib/types";

export const analysisStages: Omit<AnalysisStage, "status">[] = [
  {
    id: "read",
    label: "Reading course materials",
    description: "Extracting text and structure from your files",
  },
  {
    id: "topics",
    label: "Identifying topics",
    description: "Mapping concepts across your materials",
  },
  {
    id: "formulas",
    label: "Extracting formulas",
    description: "Detecting definitions, identities, and key equations",
  },
  {
    id: "concepts",
    label: "Detecting important concepts",
    description: "Scoring each concept by frequency and emphasis",
  },
  {
    id: "patterns",
    label: "Analyzing question patterns",
    description: "Studying how your instructor frames questions",
  },
  {
    id: "plan",
    label: "Building practice plan",
    description: "Prioritizing topics and difficulty distribution",
  },
];

export const generationStages: Omit<GenerationProgress, "percent">[] = [
  { stage: "scope", message: "Course scope analyzed" },
  { stage: "topics", message: "High-priority topics identified" },
  { stage: "patterns", message: "Question patterns analyzed" },
  { stage: "questions", message: "Questions generated" },
  { stage: "solutions", message: "Detailed solutions written" },
  { stage: "verify", message: "Verifying calculations and answer consistency" },
  { stage: "done", message: "Practice pack ready" },
];
