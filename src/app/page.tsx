import { Header } from "@/components/header";
import { GreetingSection } from "@/components/greeting-section";
import { WealthScoreGauge } from "@/components/wealth-score-gauge";
import { FinancialIndependence } from "@/components/financial-independence";
import { ScoreBreakdown } from "@/components/score-breakdown";
import { RoadmapSection } from "@/components/roadmap-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-[#EEF5FB] to-[#F5F9FC] px-2 pt-3 md:pt-6 pb-9 text-(--color-text-primary) mx-auto">
      <div className="mx-auto max-w-[1100px] px-2">
        <Header />

        <GreetingSection />

        <section className="mt-4 grid grid-cols-1 md:grid-cols-3 bg-linear-to-r from-red-50/65 to-[#EDF4FB] rounded-2xl border border-blue-200 shadow-[0_6px_16px_rgba(61,90,123,0.07)]">
          <div className="flex justify-center items-center">
            <WealthScoreGauge />
          </div>
          <div className="grid gap-4 p-5 col-span-2">
            <FinancialIndependence />
            <ScoreBreakdown />
          </div>
        </section>

        <RoadmapSection />
      </div>
    </main>
  );
}
