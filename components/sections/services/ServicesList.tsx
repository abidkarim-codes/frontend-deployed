"use client";

import React, { useRef } from "react";
import {
  serviceCategoryMap,
  getServicesByCategory,
} from "../../../data/services/services-list";

interface ServiceCardsCarouselProps {
  categorySlug: string;
}

export default function ServicesList({
  categorySlug = "ai-agents",
}: ServiceCardsCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categoryData = serviceCategoryMap[categorySlug];
  const servicesList = getServicesByCategory(categorySlug);

  if (!categoryData || servicesList.length === 0) return null;

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 600;

      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="services"
      className="w-full bg-slate-50 py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto w-full">
        {/* Header */}
        <div className="flex justify-between items-end mb-16 w-full">
          <h2 className="text-4xl md:text-[56px] font-bold text-[#0f172a] tracking-tight leading-none">
            {categoryData.categoryHeading}
          </h2>

          {/* Controls */}
          <div className="hidden md:flex gap-4">
            <button
              onClick={() => handleScroll("left")}
              className="w-14 h-14 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] transition-all duration-300 ease-in-out shadow-sm"
              aria-label="Scroll left"
            >
              <span className="text-2xl">←</span>
            </button>

            <button
              onClick={() => handleScroll("right")}
              className="w-14 h-14 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] transition-all duration-300 ease-in-out shadow-sm"
              aria-label="Scroll right"
            >
              <span className="text-2xl">→</span>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto scrollbar-none snap-x snap-mandatory w-full pb-10"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {servicesList.map((service, idx) => (
            <div
              key={idx}
              className="
                min-w-[90vw] md:min-w-[540px] max-w-[600px]
                h-[500px] md:h-[480px]
                bg-white border border-gray-100
                p-10 md:p-14
                flex flex-col justify-between
                snap-start relative group select-none overflow-hidden

                hover:bg-purple-800
                hover:bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))]
                hover:from-purple-700
                hover:via-purple-800
                hover:to-purple-950
                hover:border-purple-700

                hover:shadow-2xl
                hover:-translate-y-2
                transition-all duration-700 ease-out
              "
            >
              {/* Hero Glow */}
              <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700" />

              {/* Hero Accent Shapes */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div
                  className="absolute -top-10 -right-10 w-[220px] h-[220px] opacity-[0.12]"
                  style={{
                    background:
                      "linear-gradient(135deg, #A78BFA 0%, transparent 60%)",
                    clipPath:
                      "polygon(50% 0%, 100% 0%, 100% 50%)",
                  }}
                />

                <div
                  className="absolute top-10 right-10 w-[120px] h-[120px] opacity-[0.08]"
                  style={{
                    background:
                      "linear-gradient(180deg, #A78BFA 0%, transparent 70%)",
                    clipPath:
                      "polygon(30% 0%, 100% 0%, 100% 70%)",
                  }}
                />
              </div>

              {/* Tag */}
              <div className="relative z-10">
                <span className="text-xs md:text-[14px] font-mono font-bold tracking-[0.2em] text-gray-400 group-hover:text-white/60 block uppercase transition-colors duration-500">
                  {service.tag}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 w-full flex flex-col gap-6 mt-4">
                <h3 className="text-3xl md:text-[40px] font-bold text-[#0f172a] group-hover:text-white leading-[1.1] tracking-tight transition-colors duration-500">
                  {service.title}
                </h3>

                <p className="text-base md:text-[17px] text-white/90 font-normal leading-[1.7] opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-[220px] overflow-hidden transition-all duration-700 ease-in-out delay-100">
                  {service.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div
                className="
                  absolute bottom-0 right-0
                  w-16 h-16
                  border-t border-l border-gray-100
                  text-[#A78BFA]
                  group-hover:bg-white
                  group-hover:border-white
                  transition-all duration-500
                  flex items-center justify-center
                  z-10
                "
              >
                <span className="text-2xl font-bold">
                  <span className="inline-block group-hover:rotate-90 transition-transform duration-700">
                    ↗
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}