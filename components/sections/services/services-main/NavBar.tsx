"use client";

import React, { useRef } from "react";

const navLinks = [
  { label: "AI & Data Innovation", id: "ai-data" },
  { label: "Cloud & Infrastructure", id: "cloud" },
  { label: "Advisory & Strategy", id: "advisory" },
  { label: "Optimization & Quality", id: "optimization" },
];

export default function ServicesNav() {
  const navRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div
        ref={navRef}
        className="w-full px-8 md:px-16 lg:px-20 py-5 flex items-center gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {navLinks.map((link, i) => (
          <a
            key={i}
            href={`#${link.id}`}
            onClick={(e) => handleScroll(e, link.id)}
            className="flex-shrink-0 text-xs md:text-sm text-gray-900 font-semibold px-6 py-3.5 border border-gray-200 rounded-none bg-white hover:text-[#5B21B6] hover:border-[#5B21B6] hover:bg-purple-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}