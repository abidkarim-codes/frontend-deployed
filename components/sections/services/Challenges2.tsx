import { getStatsBySlug2, ServiceStatsGroup2, serviceStatsMap2 } from "../../../data/services/service-challenges";

interface Challenges2Props {
  slug: string;
}

export default function Challenges2({ slug }: Challenges2Props) {
  const rawData = typeof getStatsBySlug2 === 'function'
    ? getStatsBySlug2(slug)
    : serviceStatsMap2[slug];

  console.log("Challenges2 - Raw data fetched for slug:", slug, rawData);

  if (!rawData) {
    return (
      <div role="alert" className="w-full px-4 py-16 font-sans">
        <p className="text-gray-500 text-center">No challenges found for this service.</p>
      </div>
    );
  }

  const currentData = Array.isArray(rawData)
    ? { heading: "Common Challenges", cards: rawData } as ServiceStatsGroup2
    : rawData as ServiceStatsGroup2;

  return (
    <section
      className="w-full px-4 md:px-8 py-24 font-sans bg-white"
      aria-label="Service challenges"
      id="challenges"
    >
      {/* Heading */}
      <h2
        id="challenges-heading"
        className="text-3xl md:text-[42px] font-bold text-[#0f172a] tracking-tight mb-16 leading-tight"
      >
        {currentData.heading}
      </h2>

      {/* Cards grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 items-stretch"
        role="list"
        aria-labelledby="challenges-heading"
      >
        {currentData.cards.map((card, index) => (
          <article
            key={`${slug}-card-${index}`}
            style={{
              ['--card-desktop-height' as string]: card.desktopHeight || 'auto'
            }}
            className="flex flex-col justify-between border border-gray-200 bg-white p-8 md:p-10
                       relative transition-all duration-200 hover:shadow-md
                       h-full min-h-[420px]
                       border-t-0 first:border-t md:[&:nth-child(n)]:border-t"
            aria-labelledby={`card-title-${slug}-${index}`}
          >
            {/* Top accent bar — purple-800 brand color */}
            <div className="absolute top-0 left-0 right-0 h-[5px] bg-purple-800" />

            <div className="pt-2">
              {/* Source / title */}
              <h3
                id={`card-title-${slug}-${index}`}
                className="text-xl md:text-2xl font-bold text-[#0f172a] mb-4 leading-snug"
              >
                {card.source}
              </h3>

              {/* Description */}
              <p className="text-lg md:text-[19px] text-gray-600 leading-relaxed">
                {card.text}
              </p>
            </div>

            {/* Optional percentage */}
            {card.percentage && (
              <div className="mt-6 pt-5 border-t border-gray-100">
                <span className="text-6xl md:text-[80px] font-bold text-purple-800 leading-none tracking-tighter">
                  {card.percentage}
                </span>
              </div>
            )}

            {/* Optional logo */}
            {card.logoUrl && (
              <div className="mt-5 flex items-center gap-2">
                <img
                  src={card.logoUrl}
                  alt={`${card.source} logo`}
                  className="h-5 max-w-[80px] object-contain"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
                <span className="text-[13px] font-medium text-gray-500 flex items-center gap-0.5">
                  {card.source}
                  <span className="text-[11px] text-gray-400">↗</span>
                </span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}