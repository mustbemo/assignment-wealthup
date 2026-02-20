import { roadmapSteps } from "@/data/constants";
import { ActiveStepCard } from "./active-step-card";
import { LockedStepCard } from "./locked-step-card";

export function RoadmapSection() {
  return (
    <section className="mt-5 rounded-2xl border border-blue-200 bg-white px-4 pt-4 pb-4 shadow-[0_6px_16px_rgba(61,90,123,0.07)]">
      <h2 className="m-0 text-base md:text-lg text-(--color-text-primary-dark)">
        Your personalized roadmap to{" "}
        <span className="font-bold">70+ WealthUp</span> score
      </h2>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {roadmapSteps.map((step) =>
          step.locked ? (
            <LockedStepCard key={step.id} step={step} />
          ) : (
            <ActiveStepCard key={step.id} step={step} />
          ),
        )}
      </div>
    </section>
  );
}
