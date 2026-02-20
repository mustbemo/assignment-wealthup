import styles from "./page.module.css";

type ScoreMetric = {
  label: string;
  value: number;
  total: number;
};

type RoadmapStep = {
  id: number;
  label: string;
  title: string;
  description: string;
  points: number;
  cta: string;
  locked: boolean;
};

const currentScore = 43;
const targetScore = 70;

const scoreMetrics: ScoreMetric[] = [
  { label: "Emergency Funds", value: 0, total: 20 },
  { label: "Liquidity", value: 8, total: 20 },
  { label: "Investments", value: 20, total: 20 },
  { label: "Health Insurance", value: 20, total: 20 },
  { label: "Life Insurance", value: 7, total: 20 },
  { label: "Savings", value: 16, total: 20 },
];

const roadmapSteps: RoadmapStep[] = [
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

const savingOptions = ["₹500", "₹1,000", "₹5,000", "₹6,000"];

const recommendedFunds = [
  { name: "HDFC Mid-Cap Fund", annualized: "26.4% CAGR" },
  { name: "Bandhan Small Cap Fund", annualized: "32.6% CAGR" },
];

const gaugeCenterX = 112;
const gaugeCenterY = 120;
const gaugeRadius = 86;
const halfArcLength = Math.PI * gaugeRadius;
const scoreArcLength = (currentScore / 100) * halfArcLength;

const markerAngle = Math.PI - (targetScore / 100) * Math.PI;
const markerX = gaugeCenterX + gaugeRadius * Math.cos(markerAngle);
const markerY = gaugeCenterY - gaugeRadius * Math.sin(markerAngle);

function VerifiedShield() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={styles.badgeIcon}
      focusable="false"
    >
      <path
        d="M8 1.2 13.4 3v3.6c0 3.3-2.3 6.1-5.4 7.2C4.9 12.7 2.6 9.9 2.6 6.6V3L8 1.2Z"
        fill="#219653"
      />
      <path
        d="m5.9 8.1 1.3 1.3 3-3.1"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      aria-hidden
      className={styles.sparkIcon}
      focusable="false"
    >
      <path
        d="m8.2 1.2-5 6.3h2.9L5.8 12.8l5-6.3H8l.2-5.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      aria-hidden
      className={styles.lockIcon}
      focusable="false"
    >
      <path
        d="M10.6 5.7H9.8V4.5a2.8 2.8 0 1 0-5.6 0v1.2h-.8c-.5 0-.9.4-.9.9v4.5c0 .5.4.9.9.9h7.2c.5 0 .9-.4.9-.9V6.6c0-.5-.4-.9-.9-.9ZM5.3 4.5a1.7 1.7 0 0 1 3.4 0v1.2H5.3V4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.canvas}>
        <header className={styles.header}>
          <p className={styles.logo}>
            <span>wealth</span>
            <strong>up</strong>
          </p>
        </header>

        <section className={styles.hero}>
          <div>
            <h1 className={styles.greeting}>
              Good Morning, <span>Ankit!</span>
            </h1>
            <p className={styles.subtitle}>
              At 28, your income is strong, but your wealth efficiency is
              lagging.
            </p>
          </div>
          <div className={styles.verified}>
            <VerifiedShield />
            Verified Analysis
          </div>
        </section>

        <section className={styles.scoreCard}>
          <div className={styles.gaugeColumn}>
            <div className={styles.gaugeCallout}>
              You need <strong>+27</strong> points to
              <br />
              reach a <strong>good score of 70</strong>
            </div>
            <svg
              viewBox="0 0 224 132"
              className={styles.gauge}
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
                  <stop offset="1" stopColor="#52d273" />
                </linearGradient>
              </defs>
              <path
                d="M26 120 A86 86 0 0 1 198 120"
                fill="none"
                stroke="#E7EBEF"
                strokeLinecap="round"
                strokeWidth="15"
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
              />
            </svg>
            <div className={styles.scoreNumber}>{currentScore}</div>
            <p className={styles.scoreLabel}>Current WealthUp Score</p>
            <p className={styles.peerHint}>
              Better than <strong>46%</strong> of peers
            </p>
          </div>

          <div className={styles.insightsColumn}>
            <article className={styles.ageCard}>
              <p className={styles.ageHeading}>Financial independence age</p>
              <div className={styles.ageGrid}>
                <div>
                  <p className={styles.ageLabel}>Current Trajectory</p>
                  <p className={styles.ageValue}>65</p>
                </div>
                <div className={styles.ageArrow}>❯</div>
                <div>
                  <p className={styles.ageLabel}>Your Potential</p>
                  <p className={`${styles.ageValue} ${styles.potentialAge}`}>
                    38
                  </p>
                </div>
              </div>
              <p className={styles.soonerTag}>27 years sooner!</p>
              <div className={styles.ageFootnotes}>
                <p>Based on current savings you have</p>
                <p>By following our personalized roadmap</p>
              </div>
            </article>

            <div>
              <h2 className={styles.breakdownTitle}>Your score breakdown</h2>
              <div className={styles.breakdownGrid}>
                {scoreMetrics.map((metric) => {
                  const fillWidth = `${(metric.value / metric.total) * 100}%`;
                  return (
                    <div key={metric.label} className={styles.metric}>
                      <div className={styles.metricRow}>
                        <p>{metric.label}</p>
                        <p>
                          {metric.value} / {metric.total}
                        </p>
                      </div>
                      <div className={styles.metricTrack}>
                        <span
                          className={styles.metricFill}
                          style={{ width: fillWidth }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.roadmapCard}>
          <h2 className={styles.roadmapTitle}>
            Your personalized roadmap to <strong>70+ WealthUp score</strong>
          </h2>

          <div className={styles.roadmapGrid}>
            {roadmapSteps.map((step) => (
              <article
                key={step.id}
                className={`${styles.stepCard} ${
                  step.locked ? styles.stepLocked : styles.stepActive
                }`}
              >
                <p
                  className={`${styles.stepLabel} ${
                    step.locked ? styles.stepLabelMuted : styles.stepLabelAlert
                  }`}
                >
                  {step.label}
                </p>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>

                {step.id === 1 ? (
                  <div className={styles.stepContent}>
                    <p className={styles.smallTitle}>I can commit to saving</p>
                    <div className={styles.savingOptions}>
                      {savingOptions.map((amount, index) => (
                        <button
                          type="button"
                          key={amount}
                          className={`${styles.savingChip} ${
                            index === 2 ? styles.savingChipActive : ""
                          }`}
                        >
                          {amount}
                        </button>
                      ))}
                      <span className={styles.customAmount}>Enter amount</span>
                    </div>

                    <p className={styles.smallTitle}>
                      Recommended Funds <span>(Top performers)</span>
                    </p>

                    <div className={styles.fundGrid}>
                      {recommendedFunds.map((fund) => (
                        <article key={fund.name} className={styles.fundCard}>
                          <span className={styles.fundFlag} aria-hidden />
                          <div className={styles.fundInfo}>
                            <p>{fund.name}</p>
                            <span>{fund.annualized}</span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className={styles.lockedSpacer} />
                )}

                <button
                  type="button"
                  disabled={step.locked}
                  className={`${styles.stepButton} ${
                    step.locked ? styles.stepButtonLocked : styles.stepButtonLive
                  }`}
                >
                  {step.cta}
                  <span className={styles.pointsPill}>{step.points} pts</span>
                </button>

                <p
                  className={`${styles.stepFootnote} ${
                    step.locked ? "" : styles.stepFootnoteLive
                  }`}
                >
                  {step.locked ? <LockIcon /> : <SparkIcon />}
                  {step.locked
                    ? "Complete step 1 (critical) to unlock"
                    : "Express setup: Complete in under 3 minutes"}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
