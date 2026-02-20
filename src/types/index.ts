export type ScoreMetric = {
  label: string;
  value: number;
  total: number;
};

export type RoadmapStep = {
  id: number;
  label: string;
  title: string;
  description: string;
  points: number;
  cta: string;
  locked: boolean;
};
