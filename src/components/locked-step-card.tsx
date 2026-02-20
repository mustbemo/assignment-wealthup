import type { RoadmapStep } from "@/types";
import { Lock } from "lucide-react";

type LockedStepCardProps = {
  step: RoadmapStep;
};

export function LockedStepCard({ step }: LockedStepCardProps) {
  return (
    <article className="flex min-h-[360px] flex-col rounded-2xl border border-(--color-border-locked) bg-[#F6F6F6] p-3">
      <p className="m-0 text-[11px] font-semibold text-(--color-step-label-muted)">
        {step.label}
      </p>
      <h3 className="mt-2 text-base font-semibold text-(--color-text-primary-dark)">
        {step.title}
      </h3>
      <p className="text-[11px] font-normal text-(--color-text-muted)">
        {step.description}
      </p>

      <div className="h-20 flex-1" />

      <button
        type="button"
        disabled
        className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-0 bg-[linear-gradient(90deg,#86a8cc_0%,#9dc0e2_100%)] text-sm font-semibold text-(--color-button-text-disabled) cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-focus-ring)"
      >
        {step.cta}
        <span className="rounded-full bg-white px-2 py-1 text-[11px] font-bold text-green-600">
          + {step.points} pts
        </span>
      </button>

      <p className="mt-2 mb-4 inline-flex items-center justify-center gap-2 text-[11px] font-medium text-gray-500">
        <Lock className="h-[13px] w-[13px] shrink-0 text-(--color-icon-lock)" />
        Complete step 1 (critical) to unlock
      </p>
    </article>
  );
}
