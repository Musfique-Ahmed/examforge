"use client";

import { useState } from "react";
import { Topbar } from "@/components/shell/topbar";
import { WizardProvider, useWizard } from "@/components/wizard/wizard-context";
import { Stepper } from "@/components/wizard/stepper";
import { CourseStep } from "@/components/wizard/steps/course-step";
import { UploadStep } from "@/components/wizard/steps/upload-step";
import { AnalysisStep } from "@/components/wizard/steps/analysis-step";
import { SettingsStep } from "@/components/wizard/steps/settings-step";
import { GenerationStep } from "@/components/wizard/steps/generation-step";

const completedBefore = (current: string) => {
  const order = ["course", "upload", "analysis", "settings", "generation"];
  const idx = order.indexOf(current);
  return order.slice(0, idx);
};

export default function CreatePage() {
  return (
    <WizardProvider>
      <CreatePageContent />
    </WizardProvider>
  );
}

function CreatePageContent() {
  const { step } = useWizard();
  return (
    <>
      <Topbar title="Create Practice Pack" subtitle="Step-by-step wizard" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="mx-auto max-w-4xl space-y-6">
          <Stepper
            currentStep={step}
            completedSteps={completedBefore(step) as any}
          />
          {step === "course" && <CourseStep />}
          {step === "upload" && <UploadStep />}
          {step === "analysis" && <AnalysisStep />}
          {step === "settings" && <SettingsStep />}
          {step === "generation" && <GenerationStep />}
        </div>
      </main>
    </>
  );
}