import type {
  Question,
  AnalysisResult,
  GenerationSpec,
  GenerationProgress,
} from "../../types";

export interface VerificationReport {
  verifiedCount: number;
  flagged: { questionId: string; reason: string }[];
  passedAt: string;
}

export interface AIProvider {
  analyzeMaterials(hasLectureMaterial: boolean): Promise<AnalysisResult>;
  generateQuestions(
    spec: GenerationSpec,
    courseName: string
  ): AsyncIterable<GenerationProgress>;
  buildQuestions(spec: GenerationSpec, courseName: string): Promise<Question[]>;
  regenerateQuestion(
    q: Question,
    mode: "harder" | "easier" | "similar"
  ): Promise<Question>;
  improveExplanation(q: Question): Promise<Question>;
  verifyAnswers(questions: Question[]): Promise<VerificationReport>;
}

export type { Question, AnalysisResult, GenerationSpec, GenerationProgress };