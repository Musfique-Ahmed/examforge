import type {
  AIProvider,
  AnalysisResult,
  GenerationSpec,
  GenerationProgress,
  Question,
  VerificationReport,
} from "./types";
import { generateQuestionsForSpec } from "./generator";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class MockAIProvider implements AIProvider {
  async analyzeMaterials(
    hasLectureMaterial: boolean
  ): Promise<AnalysisResult> {
    await sleep(400);
    // Returns seeded DBMS analysis as the mock
    const { seedAnalysis } = await import("../../data/seed");
    return {
      ...seedAnalysis,
      hasLectureMaterial,
      detectedAt: new Date().toISOString(),
    };
  }

  async *generateQuestions(
    spec: GenerationSpec,
    courseName: string
  ): AsyncIterable<GenerationProgress> {
    const stages: GenerationProgress[] = [
      { stage: "scope", message: "Course scope analyzed", percent: 14 },
      { stage: "topics", message: "High-priority topics identified", percent: 28 },
      { stage: "patterns", message: "Question patterns analyzed", percent: 42 },
      { stage: "questions", message: "Generating original questions", percent: 60 },
      { stage: "solutions", message: "Writing detailed solutions", percent: 78 },
      { stage: "verify", message: "Verifying calculations and answer consistency", percent: 92 },
      { stage: "done", message: "Practice pack ready", percent: 100 },
    ];

    for (const stage of stages) {
      await sleep(700 + Math.random() * 600);
      yield stage;
    }

    // Suppress unused warnings - real LLM would use these
    void courseName;
  }

  async buildQuestions(spec: GenerationSpec, courseName: string): Promise<Question[]> {
    return generateQuestionsForSpec(spec, courseName);
  }

  async regenerateQuestion(q: Question, mode: "harder" | "easier" | "similar"): Promise<Question> {
    await sleep(800);
    const prefix = {
      harder: "Advanced: ",
      easier: "Foundational: ",
      similar: "Variant: ",
    }[mode];
    return {
      ...q,
      question: prefix + q.question,
      solution: q.solution + (mode === "harder" ? " (More rigorous analysis required.)" : ""),
    };
  }

  async improveExplanation(q: Question): Promise<Question> {
    await sleep(800);
    return {
      ...q,
      solution: q.solution + "\n\nAdditional context: This explanation emphasizes the underlying intuition and connects the result to broader concepts in the topic.",
    };
  }

  async verifyAnswers(questions: Question[]): Promise<VerificationReport> {
    await sleep(500);
    return {
      verifiedCount: questions.length,
      flagged: [],
      passedAt: new Date().toISOString(),
    };
  }
}

export const aiProvider: AIProvider = new MockAIProvider();