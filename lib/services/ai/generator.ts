import type { GenerationSpec, Question, Difficulty, QuestionType } from "../../types";
import { seedTopics, seedQuestions } from "../../data/seed";

// Deterministic generator that returns realistic, course-grounded questions
// Today: uses seed question bank and re-shapes to match the spec.
// Tomorrow: this function will be replaced with an LLM call.
export async function generateQuestionsForSpec(
  spec: GenerationSpec,
  _courseName: string
): Promise<Question[]> {
  void _courseName;
  // Filter seed questions by type if specified
  const pool = spec.types.length > 0
    ? seedQuestions.filter((q) => spec.types.includes(q.type))
    : seedQuestions;

  const filtered = pool.slice(0, spec.questionCount);

  // If we don't have enough, fill with variants
  const result: Question[] = [...filtered];
  let idx = 0;
  while (result.length < spec.questionCount) {
    const base = seedQuestions[idx % seedQuestions.length];
    const newNum = result.length + 1;
    result.push({
      ...base,
      id: `q-gen-${newNum}-${Math.random().toString(36).slice(2, 6)}`,
      number: newNum,
      question: `(Variant ${Math.floor(newNum / seedQuestions.length) + 1}) ${base.question}`,
    });
    idx++;
  }

  // Distribute difficulty if not mixed
  if (spec.difficulty !== "mixed") {
    const target = spec.difficulty;
    result.forEach((q, i) => {
      const rotation: Difficulty[] =
        target === "easy"
          ? ["easy", "easy", "medium", "medium", "hard"]
          : target === "medium"
          ? ["medium", "medium", "hard", "hard", "easy"]
          : target === "hard"
          ? ["hard", "hard", "exam", "exam", "medium"]
          : ["exam", "exam", "hard", "hard", "medium"];
      q.difficulty = rotation[i % rotation.length];
    });
  }

  return result.slice(0, spec.questionCount);
}

export const difficultyLabel: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  exam: "Exam-level",
};

export const typeLabel: Record<QuestionType, string> = {
  conceptual: "Conceptual",
  numerical: "Numerical",
  application: "Application",
  analytical: "Analytical",
  comparison: "Comparison",
  scenario: "Scenario",
};