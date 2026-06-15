"use client";

import { useState } from "react";
import { getToolsByService, ServiceToolsGroup } from "@/data/services/services-tools";

// Increased default size from 48x48 to 68x68 to make the logos significantly larger
function LogoImg({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={68}
      height={68}
      style={{ filter: "brightness(0)" }}
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).style.opacity = "0.15";
      }}
    />
  );
}

interface ServiceToolsProps {
  serviceSlug: string;
}

export default function ServiceTools({ serviceSlug }: ServiceToolsProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const group: ServiceToolsGroup | undefined = getToolsByService(serviceSlug);
  if (!group) return null;

  const activeCategory = group.categories[activeIdx];

  return (
    // Increased vertical padding (py-20 -> py-32) and horizontal padding
    <section id="tools" className="bg-white px-6 md:px-12 py-32 border-b border-gray-100">
      {/* Expanded maximum width from max-w-5xl to max-w-[1400px] */}
      <div className="max-w-[1400px] mx-auto">

        {/* Heading - Bumped up to text-4xl/5xl/[60px] and increased bottom margin */}
        <h2 className="text-4xl md:text-5xl lg:text-[60px] font-extrabold text-[#0f172a] text-center mb-16 tracking-tight leading-tight">
          {group.heading}
        </h2>

        {/* Tab bar - Increased gap, text sizes, and bottom spacing */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-20">
          {group.categories.map((cat, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={cat.tabLabel}
                onClick={() => setActiveIdx(idx)}
                className={[
                  "relative pb-3 text-lg md:text-xl font-semibold transition-colors",
                  isActive
                    ? "text-[#5B21B6]"
                    : "text-gray-400 hover:text-gray-600",
                ].join(" ")}
              >
                {cat.tabLabel}
                {isActive && (
                  // Made active indicator line thicker (h-[2px] -> h-[3px])
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#5B21B6] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Logo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-t border-b border-gray-200">
          {activeCategory.items.map((tool, idx) => (
            <div
              key={tool.name}
              className={[
                // Increased padding from px-6 py-8 to px-8 py-12, and increased layout gaps
                "flex flex-col items-start gap-6 px-8 py-12 border-gray-200",
                "border-b md:border-b-0",
                (idx + 1) % 2 !== 0 ? "border-r" : "",
                "md:border-r"
              ].join(" ")}
            >
              {/* Tool Category Label - Increased text sizes to text-xs/sm */}
              <span className="text-xs md:text-sm font-semibold tracking-widest text-gray-400 uppercase">
                {tool.name}
              </span>
              <LogoImg src={tool.logoUrl} alt={tool.name} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}