// =====================================================
// Domain types for ExamForge
// =====================================================

export type Difficulty = "easy" | "medium" | "hard" | "exam";

export type QuestionType =
  | "conceptual"
  | "numerical"
  | "application"
  | "analytical"
  | "comparison"
  | "scenario";

export type Priority = "low" | "medium" | "high" | "critical";

export type Confidence = "confirmed" | "inferred" | "uncertain";

export type FileCategory =
  | "lecture"
  | "practice"
  | "past-exam"
  | "notes"
  | "other";

// =====================================================
// Topics
// =====================================================
export interface Topic {
  id: string;
  name: string;
  importance: Priority;
  confidence: Confidence;
  questionFrequency: number; // 0-100
  description: string;
  keyConcepts: string[];
  commonMistakes: string[];
}

// =====================================================
// Files
// =====================================================
export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string; // MIME
  category: FileCategory;
  uploadedAt: string;
  status: "uploading" | "ready" | "error";
  pageCount?: number;
}

// =====================================================
// Analysis
// =====================================================
export interface AnalysisResult {
  hasLectureMaterial: boolean;
  topics: Topic[];
  formulaCount: number;
  questionPatterns: number;
  difficultyCurve: "Easy → Medium" | "Easy → Medium → Hard" | "Medium → Hard" | "Hard";
  estimatedCoverage: number; // 0-100
  detectedAt: string;
}

// =====================================================
// Questions
// =====================================================
export interface Question {
  id: string;
  number: number;
  topicId: string;
  difficulty: Difficulty;
  type: QuestionType;
  priority: Priority;
  question: string;
  answer: string;
  solution: string;
  howToApproach: string;
  commonMistake: string;
  examTip: string;
  estimatedMinutes: number;
  tags: string[];
  mastered?: boolean;
  bookmarked?: boolean;
  attempted?: boolean;
  correct?: boolean;
}

// =====================================================
// Practice Pack
// =====================================================
export interface PracticePack {
  id: string;
  courseName: string;
  examName: string;
  examDate?: string;
  instructor?: string;
  topics: Topic[];
  questions: Question[];
  files: UploadedFile[];
  analysis: AnalysisResult;
  createdAt: string;
  updatedAt: string;
  mastery: number; // 0-100
  totalAttempted: number;
  totalMastered: number;
}

// =====================================================
// Generation spec
// =====================================================
export interface GenerationSpec {
  questionCount: number;
  difficulty: Difficulty | "mixed";
  types: QuestionType[];
  coverage: "all" | "high-priority" | "custom";
  customTopics?: string[];
  solutionDetail: "concise" | "detailed" | "very-detailed";
}

export interface GenerationProgress {
  stage:
    | "scope"
    | "topics"
    | "patterns"
    | "questions"
    | "solutions"
    | "verify"
    | "done";
  message: string;
  percent: number;
}

// =====================================================
// Analysis stage
// =====================================================
export interface AnalysisStage {
  id: string;
  label: string;
  description: string;
  status: "pending" | "in-progress" | "complete";
}

// =====================================================
// Analytics
// =====================================================
export interface TopicMastery {
  topicId: string;
  topicName: string;
  mastery: number;
  attempted: number;
  total: number;
}

export interface DailyActivity {
  date: string;
  questionsAttempted: number;
  correct: number;
}
