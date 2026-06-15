"use client";

import { getStatsBySlug, serviceStatsMap } from "../../../data/services/service-challenges";

interface ChallengesSectionProps {
  slug?: string;
}

export default function ChallengesSection({ slug = "ai-agents" }: ChallengesSectionProps) {
  const statsData = getStatsBySlug(slug);
  const dynamicHeading = serviceStatsMap[slug]?.heading || "Are AI agents the next step for your business?";

  const podiumHeights = [
    "md:h-[380px]", // Left — shortest
    "md:h-[620px]", // Middle — tallest
    "md:h-[500px]"  // Right — medium
  ];

  return (
    <section id="challenges" className="w-full bg-white py-24 px-4 md:px-8">
      <div className="w-full">

        {/* Heading */}
        <h2 className="text-3xl md:text-[42px] font-bold text-[#0f172a] tracking-tight mb-16 text-left leading-tight">
          {dynamicHeading}
        </h2>

        {/* Podium cards */}
        <div className="flex flex-col md:flex-row items-stretch md:items-end justify-between w-full">
          {statsData.map((card, idx) => (
            <div
              key={idx}
              className={`
                bg-white p-8 md:p-10 flex flex-col justify-between w-full md:w-[33.333%] relative
                border border-gray-200
                ${podiumHeights[idx]}
                ${idx === 1 ? "md:border-x-0 z-10" : ""}
                ${idx > 0 ? "border-t-0 md:border-t" : ""}
              `}
            >
              {/* Top accent bar — purple-800 instead of blue */}
              <div className="absolute top-0 left-0 right-0 h-[5px] bg-purple-800" />

              {/* Stat */}
              <div className="relative pt-2">
                <span className="text-7xl md:text-[96px] font-bold text-purple-800 block leading-none tracking-tighter mb-6">
                  {card.percentage}
                </span>
                <p className="text-lg md:text-[21px] text-[#0f172a] font-semibold leading-[1.5] tracking-normal">
                  {card.text}
                </p>
              </div>

              {/* Source footer */}
              <div className="flex items-center gap-2 pt-6 mt-auto">
                <img
                  src={card.logoUrl}
                  alt={`${card.source} logo`}
                  className="h-5 max-w-[80px] object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <span className="text-[13px] font-medium text-gray-500 flex items-center gap-0.5">
                  {card.source}
                  <span className="text-[11px] text-gray-400 font-normal">↗</span>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}