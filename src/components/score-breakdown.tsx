import { scoreMetrics } from "@/data/constants";

export function ScoreBreakdown() {
  return (
    <div>
      <h2 className="mb-3 text-sm md:text-base text-(--color-text-primary-dark)">
        Your score breakdown
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scoreMetrics.map((metric, index) => {
          const ratio =
            metric.total === 0
              ? 0
              : Math.min(Math.max(metric.value / metric.total, 0), 1);
          const fillWidth = `${ratio * 100}%`;
          const minWidth = ratio > 0 ? "4%" : "0";

          let barClass = "";

          if (ratio <= 0.34) {
            barClass = "bg-[linear-gradient(90deg,#ff5e67_0%,#ff5e67_100%)]";
          } else if (ratio <= 0.67) {
            barClass = "bg-[linear-gradient(90deg,#ff5e67_0%,#ffbf5d_100%)]";
          } else {
            barClass =
              "bg-[linear-gradient(90deg,#ff5e67_0%,#ffbf5d_52%,#56d66f_100%)]";
          }

          return (
            <div
              key={metric.label}
              className={`min-w-0 ${
                index % 3 !== 0
                  ? "md:pl-4 md:border-l-2 md:border-slate-200"
                  : ""
              }`}
            >
              <div className="mb-2 flex justify-between gap-3">
                <p className="m-0 text-sm font-medium text-(--color-text-primary-dark)">
                  {metric.label}
                </p>
                <p className="m-0 text-sm font-medium text-(--color-text-primary-dark)">
                  {metric.value} / {metric.total}
                </p>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                <span
                  className={`block h-full rounded-[inherit] ${barClass}`}
                  style={{ width: fillWidth, minWidth }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
