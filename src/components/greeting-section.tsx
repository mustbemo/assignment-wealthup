import { ShieldCheck } from "lucide-react";

export function GreetingSection() {
  return (
    <section className="mt-3 mb-6 flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="m-0 text-xl md:text-2xl lg:text-[28px] tracking-[-0.025em] text-(--color-text-primary)">
          Good Morning,{" "}
          <span className="font-bold text-(--color-text-heading-dark)">
            Ankit!
          </span>
        </h1>
        <p className="mt-2 text-[13px] md:text-sm lg:text-base leading-[1.35] font-normal text-(--color-text-primary)">
          At <span className="font-bold">28</span>, your income is strong, but
          your wealth efficiency is lagging.
        </p>
      </div>
      <div className="mt-2 md:mt-4 inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full border border-(--color-badge-success-border) bg-[#E2FFE2] px-3 py-2 md:px-4 text-xs md:text-sm font-semibold text-(--color-badge-success)">
        <ShieldCheck className="h-4 w-4 shrink-0 text-(--color-badge-success-icon)" />
        Verified Analysis
      </div>
    </section>
  );
}
