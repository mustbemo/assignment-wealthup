import type { ScoreMetric, RoadmapStep } from "@/types";

export const currentScore = 43;
export const targetScore = 70;

export const scoreMetrics: ScoreMetric[] = [
  { label: "Emergency Funds", value: 0, total: 20 },
  { label: "Liquidity", value: 11, total: 20 },
  { label: "Investments", value: 20, total: 20 },
  { label: "Health Insurance", value: 20, total: 20 },
  { label: "Life Insurance", value: 7, total: 20 },
  { label: "Savings", value: 16, total: 20 },
];

export const roadmapSteps: RoadmapStep[] = [
  {
    id: 1,
    label: "Step 1: Critical",
    title: "Build your safety net (Emergency fund)",
    description:
      "First, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.",
    points: 20,
    cta: "Start Investing Today",
    locked: false,
  },
  {
    id: 2,
    label: "Step 2",
    title: "Optimize investments",
    description:
      "Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile.",
    points: 12,
    cta: "Begin Investing",
    locked: true,
  },
  {
    id: 3,
    label: "Step 3",
    title: "Maximize growth",
    description:
      "Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles.",
    points: 8,
    cta: "Analyse your Mutual Funds",
    locked: true,
  },
];

export const savingOptions = ["₹500", "₹1,000", "₹5,000", "₹6,000"];

export const recommendedFunds = [
  { name: "HDFC Mid-Cap Fund", annualized: "26.6% (3Y)" },
  { name: "Bandhan Small Cap Fund", annualized: "32% (3Y)" },
];

export const gaugeCenterX = 112;
export const gaugeCenterY = 120;
export const gaugeRadius = 86;
export const halfArcLength = Math.PI * 86;
export const scoreArcLength = (currentScore / 100) * halfArcLength;

export const markerAngle = Math.PI - (targetScore / 100) * Math.PI;
export const markerX = gaugeCenterX + gaugeRadius * Math.cos(markerAngle);
export const markerY = gaugeCenterY - gaugeRadius * Math.sin(markerAngle);
