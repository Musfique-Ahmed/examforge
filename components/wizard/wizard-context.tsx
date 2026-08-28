"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type {
  UploadedFile,
  GenerationSpec,
  AnalysisResult,
} from "@/lib/types";

export type WizardStep =
  | "course"
  | "upload"
  | "analysis"
  | "settings"
  | "generation"
  | "done";

export interface WizardData {
  courseName: string;
  examName: string;
  examDate: string;
  instructor: string;
  files: UploadedFile[];
  analysis: AnalysisResult | null;
  spec: GenerationSpec;
}

const defaultSpec: GenerationSpec = {
  questionCount: 30,
  difficulty: "mixed",
  types: ["conceptual", "numerical", "application", "analytical", "comparison", "scenario"],
  coverage: "all",
  solutionDetail: "detailed",
};

interface WizardContextValue {
  step: WizardStep;
  data: WizardData;
  setStep: (step: WizardStep) => void;
  updateData: (patch: Partial<WizardData>) => void;
  setSpec: (spec: GenerationSpec) => void;
  reset: () => void;
}

const WizardContext = createContext<WizardContextValue | null>(null);

const initialData: WizardData = {
  courseName: "",
  examName: "",
  examDate: "",
  instructor: "",
  files: [],
  analysis: null,
  spec: defaultSpec,
};

export function WizardProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<WizardStep>("course");
  const [data, setData] = useState<WizardData>(initialData);

  return (
    <WizardContext.Provider
      value={{
        step,
        data,
        setStep,
        updateData: (patch) => setData((d) => ({ ...d, ...patch })),
        setSpec: (spec) => setData((d) => ({ ...d, spec })),
        reset: () => setData(initialData),
      }}
    >
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard must be used within WizardProvider");
  return ctx;
}

export const STEPS: { id: WizardStep; label: string; description: string }[] = [
  {
    id: "course",
    label: "Course",
    description: "Tell us about your course",
  },
  {
    id: "upload",
    label: "Materials",
    description: "Add your files",
  },
  {
    id: "analysis",
    label: "Analysis",
    description: "AI reviews your course",
  },
  {
    id: "settings",
    label: "Settings",
    description: "Customize the pack",
  },
  {
    id: "generation",
    label: "Generation",
    description: "Building your pack",
  },
];