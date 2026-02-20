import {
  currentScore,
  halfArcLength,
  scoreArcLength,
  markerX,
  markerY,
} from "@/data/constants";

export function WealthScoreGauge() {
  return (
    <div className="relative flex flex-col items-center w-full">
      <div className="absolute top-0 right-3 md:right-7 translate-y-[-46%] rounded-[10px] border border-(--color-border-light) bg-white px-3 py-3 text-[11px] md:text-xs text-[#7087a1] shadow-[0_7px_14px_rgba(68,94,125,0.14)]">
        You need <strong>+27</strong> points to
        <br />
        reach a <strong>good score of 70</strong>
      </div>
      <svg
        viewBox="0 0 224 132"
        className="mt-5 w-full max-w-[252px]"
        role="img"
        aria-label={`Current WealthUp score ${currentScore} out of 100`}
      >
        <defs>
          <linearGradient
            id="scoreGradient"
            x1="26"
            y1="120"
            x2="198"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#ff5f66" />
            <stop offset="0.6" stopColor="#ff9f43" />
            <stop offset="1" stopColor="#ff9f43" />
          </linearGradient>
        </defs>
        <path
          d="M26 120 A86 86 0 0 1 198 120"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeWidth="18"
        />
        <path
          d="M26 120 A86 86 0 0 1 198 120"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeDasharray={`${scoreArcLength} ${halfArcLength}`}
          strokeLinecap="round"
          strokeWidth="15"
        />
        <circle cx={markerX} cy={markerY} r="4.5" fill="#CDD3DA" />
        <line
          x1={markerX}
          x2={markerX + 17}
          y1={markerY}
          y2={markerY - 20}
          stroke="#CDD3DA"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      </svg>
      <div className="mt-[-60px] text-[56px] md:text-6xl leading-none font-bold text-(--color-score-number)">
        {currentScore}
      </div>
      <p className="mt-1 text-base md:text-lg font-semibold text-(--color-score-text) text-center">
        Current WealthUp Score
      </p>
      <p className="mt-4 text-sm font-normal text-(--color-text-light)">
        Better than{" "}
        <span className="font-medium text-(--color-score-label)">46%</span> of
        peers
      </p>
    </div>
  );
}
