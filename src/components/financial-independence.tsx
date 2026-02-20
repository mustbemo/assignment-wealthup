export function FinancialIndependence() {
  return (
    <article className="relative">
      <p className="text-sm md:text-base text-(--color-text-primary-dark) py-2">
        Financial independence age
      </p>
      <div className="mt-2 grid grid-cols-1 md:grid-cols-3 items-center">
        <div className="bg-white rounded-sm p-3 shadow-sm">
          <p className="text-center text-[13px] font-medium text-(--color-fi-label)">
            Current Trajectory
          </p>
          <p className="my-2 text-center text-xl md:text-2xl leading-none font-bold text-(--color-text-primary)">
            65
          </p>
          <p className="text-center text-[10px] text-(--color-fi-description)">
            Based on current savings <br />
            you have
          </p>
        </div>
        <div className="bg-blue-50 rounded-sm p-3 shadow-sm">
          <p className="m-0 text-center text-[13px] font-medium text-blue-400">
            Your Potential
          </p>
          <p className="my-2 text-center text-xl md:text-2xl leading-none font-bold text-(--color-text-primary)">
            38
          </p>
          <p className="text-center text-[10px] text-(--color-text-primary)">
            By following our <br />
            personalized roadmap
          </p>
        </div>
      </div>
      <div className="absolute top-24 left-[162px] -translate-y-1/2 flex items-center">
        <p className="m-0 whitespace-nowrap bg-[#00BA00] px-2 py-1 text-[10px] font-semibold text-white rounded-l-md">
          ✨ 27 years sooner!
        </p>
        <div className="w-0 h-0 border-t-11 border-t-transparent border-b-11 border-b-transparent border-l-11 border-l-[#00BA00]"></div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3"></div>
    </article>
  );
}
