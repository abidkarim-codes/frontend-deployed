"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  serviceCategoryMap,
  getServicesByCategory,
} from "../../../data/services/services-list";

interface ServiceCardsCarouselProps {
  categorySlug: string;
}

/* ── Individual card with IntersectionObserver for mobile ── */
function ServiceCard({
  service,
}: {
  service: { tag: string; title: string; description: string };
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Track mobile state reactively
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Always observe intersection
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Only activate on mobile when in view
  const active = isMobile && inView;

  return (
    <div
      ref={cardRef}
      className={`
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
      `}
      style={
        active
          ? {
              background:
                "radial-gradient(circle at top right, #7e22ce, #6b21a8, #581c87)",
              borderColor: "#7e22ce",
              boxShadow:
                "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              transform: "translateY(-8px)",
            }
          : undefined
      }
    >
      {/* Hero Glow */}
      <div
        className={`absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none blur-3xl transition-all duration-700 ${
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Hero Accent Shapes */}
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-all duration-700 ${
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <div
          className="absolute -top-10 -right-10 w-[220px] h-[220px] opacity-[0.12]"
          style={{
            background:
              "linear-gradient(135deg, #A78BFA 0%, transparent 60%)",
            clipPath: "polygon(50% 0%, 100% 0%, 100% 50%)",
          }}
        />
        <div
          className="absolute top-10 right-10 w-[120px] h-[120px] opacity-[0.08]"
          style={{
            background:
              "linear-gradient(180deg, #A78BFA 0%, transparent 70%)",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 70%)",
          }}
        />
      </div>

      {/* Tag */}
      <div className="relative z-10">
        <span
          className={`text-xs md:text-[14px] font-mono font-bold tracking-[0.2em] block uppercase transition-colors duration-500 ${
            active
              ? "text-white/60"
              : "text-gray-400 group-hover:text-white/60"
          }`}
        >
          {service.tag}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col gap-6 mt-4">
        <h3
          className={`text-3xl md:text-[40px] font-bold leading-[1.1] tracking-tight transition-colors duration-500 ${
            active
              ? "text-white"
              : "text-[#0f172a] group-hover:text-white"
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`text-base md:text-[17px] text-white/90 font-normal leading-[1.7] overflow-hidden transition-all duration-700 ease-in-out delay-100 ${
            active
              ? "opacity-100 max-h-[220px]"
              : "opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-[220px]"
          }`}
        >
          {service.description}
        </p>
      </div>

      {/* Corner Accent */}
      <div
        className={`
          absolute bottom-0 right-0
          w-16 h-16
          border-t border-l
          transition-all duration-500
          flex items-center justify-center
          z-10
          ${
            active
              ? "bg-white border-white text-[#A78BFA]"
              : "border-gray-100 text-[#A78BFA] group-hover:bg-white group-hover:border-white"
          }
        `}
      >
        <span className="text-2xl font-bold">
          <span
            className={`inline-block transition-transform duration-700 ${
              active ? "rotate-90" : "group-hover:rotate-90"
            }`}
          >
            ↗
          </span>
        </span>
      </div>
    </div>
  );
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
            <ServiceCard key={idx} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}