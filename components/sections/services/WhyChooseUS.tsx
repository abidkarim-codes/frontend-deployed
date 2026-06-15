"use client";

import { getPillarsBySlug, serviceValuePillarsMap } from "../../../data/services/why-choose-us";

interface WhyChooseUsSectionProps {
  slug: string;
}

export default function WhyChooseUsSection({ slug }: WhyChooseUsSectionProps) {
  const pillarsData = getPillarsBySlug(slug);
  
  const dynamicHeading = serviceValuePillarsMap[slug]?.heading || "Value pillars engineered for your business growth";

  if (!pillarsData || pillarsData.length === 0) {
    return null;
  }

  return (
    // Background updated to perfectly match the seamless radial gradient of the Hero component above
    <section id="why-choose-us" className="w-full bg-purple-800 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-700 via-purple-800 to-purple-950 py-32 px-6 md:px-12 transition-colors duration-300">
      <div className="w-full max-w-[1600px] mx-auto">

        {/* Dynamic Section Header — Micro-bumped font sizes to sit seamlessly below the hero */}
        <h2 className="text-4xl md:text-5xl lg:text-[64px] font-bold text-white tracking-tight mb-12 text-center max-w-5xl mx-auto leading-tight font-syne">
          {dynamicHeading}
        </h2>

        {/* CTA Button */}
        <div className="mb-20 flex justify-center w-full">
          <a
            href="#booksus"
            id="booksus"
            className="
              inline-block bg-white text-[#4c1d95] font-bold text-xl md:text-2xl 
              py-5 px-12 rounded-sm shadow-lg hover:bg-purple-50 hover:scale-105 
              transition-all duration-300 ease-in-out
            "
          >
            Book Us
          </a>
        </div>

        {/* Dynamic Responsive Grid Layout (The Containers) */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${Math.min(pillarsData.length, 4)} gap-6 items-stretch w-full`}>
          {pillarsData.map((card, idx) => (
            <div
              key={`${slug}-pillar-${idx}`}
              className="
                bg-white/10 backdrop-blur-sm p-10 md:p-12 flex flex-col justify-between w-full min-h-[400px]
                border border-white/10 rounded-sm hover:border-white/20 hover:bg-white/[0.14] transition-all duration-300 group
              "
            >
              {/* Dynamic Pillar Title — Nudged slightly up to text-[34px] for extra clean legibility */}
              <h3 className="text-2xl md:text-[34px] font-bold text-white leading-[1.25] mb-8 tracking-normal group-hover:text-purple-200 transition-colors duration-200 font-syne">
                {card.title}
              </h3>

              {/* Dynamic Pillar Description — Nudged text base clamp to scale cleanly to a 19px desktop layout */}
              <p className="text-base md:text-[19px] text-white/80 font-normal leading-[1.75] tracking-wide mt-auto">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}