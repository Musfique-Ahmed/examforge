"use client";

import { Check } from "lucide-react";
import { STEPS, type WizardStep } from "./wizard-context";
import { cn } from "@/lib/utils/cn";

interface StepperProps {
  currentStep: WizardStep;
  completedSteps: WizardStep[];
}

export function Stepper({ currentStep, completedSteps }: StepperProps) {
  return (
    <ol className="flex w-full overflow-x-auto pb-2 gap-2 sm:gap-0">
      {STEPS.map((step, idx) => {
        const isComplete = completedSteps.includes(step.id);
        const isCurrent = currentStep === step.id;
        const stepNumber = idx + 1;

        return (
          <li
            key={step.id}
            className={cn(
              "flex items-center gap-3 flex-1 min-w-fit",
              idx < STEPS.length - 1 && "sm:flex-1"
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium border transition-colors",
                  isComplete && "bg-success border-success text-success-foreground",
                  isCurrent && !isComplete && "bg-primary border-primary text-primary-foreground",
                  !isCurrent && !isComplete && "border-border bg-card text-muted-foreground"
                )}
              >
                {isComplete ? (
                  <Check className="h-4 w-4" strokeWidth={3} />
                ) : (
                  stepNumber
                )}
              </div>
              <div className="hidden sm:block">
                <p
                  className={cn(
                    "text-sm font-medium leading-none",
                    (isCurrent || isComplete) ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {step.description}
                </p>
              </div>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className={cn(
                  "hidden sm:block h-px flex-1 mx-3 transition-colors",
                  isComplete ? "bg-success/40" : "bg-border"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}