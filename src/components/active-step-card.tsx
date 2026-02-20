import type { RoadmapStep } from "@/types";
import { savingOptions, recommendedFunds } from "@/data/constants";
import Image from "next/image";
import { Zap } from "lucide-react";

type ActiveStepCardProps = {
  step: RoadmapStep;
};

export function ActiveStepCard({ step }: ActiveStepCardProps) {
  return (
    <article className="flex min-h-[360px] flex-col rounded-2xl border border-text-primary-dark bg-white p-3 shadow-[0_6px_16px_rgba(61,90,123,0.07)]">
      <p className="m-0 text-[11px] font-semibold text-(--color-step-critical)">
        {step.label}
      </p>
      <h3 className="mt-2 text-base font-semibold text-(--color-text-primary-dark)">
        {step.title}
      </h3>
      <p className="text-[11px] font-normal text-(--color-text-muted)">
        {step.description}
      </p>

      <div className="mt-4 mb-4 grid gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-(--color-text-primary-dark)">
          <p>I can commit to saving</p>
          <div className="bg-blue-50 rounded-md px-2 py-1">₹500</div>
          <p>monthly</p>
        </div>
        <div className="flex flex-wrap gap-1">
          {savingOptions.map((amount, index) => (
            <button
              type="button"
              key={amount}
              className={`cursor-pointer rounded-[5px] border px-2 py-px text-[11px] font-medium focus-visible:outline focus-visible:outline-offset-1 focus-visible:outline-(--color-focus-ring) ${
                index === 0
                  ? "border-(--color-button-selected-border) bg-(--color-button-selected-bg) text-(--color-button-selected-text)"
                  : "border-(--color-button-default-border) bg-white text-(--color-button-default-text)"
              }`}
            >
              {amount}
            </button>
          ))}
          <span className="self-center border-b border-dashed border-blue-200 pb-1 text-[11px] text-(--color-step-label-muted)">
            ₹ Enter amount
          </span>
        </div>

        <p className="pt-2 text-xs font-medium text-(--color-text-primary-dark)">
          Recommended Funds (Top performers)
        </p>

        <div className="grid grid-cols-2 gap-2">
          {recommendedFunds.map((fund) => (
            <article
              key={fund.name}
              className="flex items-center gap-2 rounded-lg border border-(--color-fund-border) bg-white p-1"
            >
              <Image
                src={
                  fund.name.startsWith("HDFC") ? "/hfdc.png" : "/bandhan.png"
                }
                alt={fund.name}
                width={20}
                height={20}
                className="h-8 w-8 shrink-0 object-contain bg-white"
              />
              <div className="min-w-0 flex flex-col">
                <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] font-medium text-gray-500">
                  {fund.name}
                </p>
                <span className="text-[10px] font-medium text-(--color-fund-return)">
                  {fund.annualized}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-0 bg-[linear-gradient(90deg,#2B5382_0%,#488AD8_100%)] text-sm font-semibold text-white shadow-[0_6px_14px_rgba(39,74,116,0.26)] transition duration-180 ease-[ease] hover:-translate-y-px hover:brightness-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-focus-ring) cursor-pointer"
      >
        {step.cta}
        <span className="rounded-full bg-white px-2 py-1 text-[11px] font-bold text-green-600">
          + {step.points} pts
        </span>
      </button>

      <p className="mt-2 inline-flex items-center justify-center gap-2 text-[10px] font-medium text-gray-500">
        <Zap className="h-[13px] w-[13px] shrink-0 text-(--color-icon-spark)" />
        Express setup: Complete in under 3 minutes
      </p>
    </article>
  );
}
