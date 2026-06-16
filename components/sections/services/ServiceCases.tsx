"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Tag {
  label: string;
  highlighted: boolean;
}

interface CaseStudy {
  title: string;
  tags: Tag[];
  logoText: string | null;
  logoImg: string | null;
  logoAlt: string;
  logoFallback: string | null;
  hasPhoto: boolean;
  photoUrl: string | null;
  quote: string;
  authorName: string | null;
  authorTitle: string;
  previewImg: string;
}

const caseStudies: CaseStudy[] = [
  {
    title: "50% faster discovery with an AI-powered knowledge sharing agent",
    tags: [
      { label: "Agriculture", highlighted: false },
      { label: "Artificial Intelligence", highlighted: true },
    ],
    logoText: null,
    logoImg: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6e/CCOF_logo.svg/320px-CCOF_logo.svg.png",
    logoAlt: "CCOF",
    logoFallback: "CCOF",
    hasPhoto: true,
    photoUrl: "https://randomuser.me/api/portraits/men/52.jpg",
    quote: "I'm going over testing feedback about the chatbot; overall, testers found the product to be fantastic. We're very happy with this.",
    authorName: "Chris Head",
    authorTitle: "Director of IT, CCOF",
    previewImg: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80",
  },
  {
    title: "Engineering the architecture behind intelligent content creation",
    tags: [
      { label: "SaaS & Technology", highlighted: false },
      { label: "Artificial Intelligence", highlighted: true },
    ],
    logoText: "vocable.",
    logoImg: null,
    logoAlt: "vocable.",
    logoFallback: null,
    hasPhoto: false,
    photoUrl: null,
    quote: "tkxel built an AI content platform that streamlined workflows, improved team alignment, and boosted productivity.",
    authorName: null,
    authorTitle: "Head of Product",
    previewImg: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
  },
  {
    title: "GreenGro cuts support time in half with AI knowledge agent",
    tags: [
      { label: "Agriculture", highlighted: false },
      { label: "Artificial Intelligence", highlighted: true },
    ],
    logoText: null,
    logoImg: "https://greengro.com/wp-content/uploads/2019/01/GreenGro-Logo.png",
    logoAlt: "GreenGro Biologicals",
    logoFallback: "GreenGro",
    hasPhoto: false,
    photoUrl: null,
    quote: "tkxel built an AI assistant that delivers accurate guidance fast and reduces manual work.",
    authorName: null,
    authorTitle: "Director of Operations",
    previewImg: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
  },
  {
    title: "How AI automation reduced manual reporting by 70% for AgriTech firm",
    tags: [
      { label: "Agriculture", highlighted: false },
      { label: "Artificial Intelligence", highlighted: true },
    ],
    logoText: "AgriTech",
    logoImg: null,
    logoAlt: "AgriTech",
    logoFallback: null,
    hasPhoto: false,
    photoUrl: null,
    quote: "The AI pipeline saved our analysts hours every week and produced more consistent outputs than any manual process we had before.",
    authorName: null,
    authorTitle: "VP of Analytics",
    previewImg: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
  },
];

function PlaceholderAvatar() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" fill="#c4b5fd" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#c4b5fd" />
    </svg>
  );
}

function LogoImage({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string | null;
}) {
  const imgRef = useRef<HTMLImageElement>(null);

  const handleError = () => {
    if (imgRef.current) imgRef.current.style.display = "none";
    const sibling = imgRef.current?.nextElementSibling as HTMLElement | null;
    if (sibling) sibling.style.display = "block";
  };

  return (
    <>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="max-h-12 max-w-[160px] object-contain"
        onError={handleError}
      />
      {fallback && (
        <span className="text-2xl font-bold text-gray-900 hidden">{fallback}</span>
      )}
    </>
  );
}

const CARD_BASE = 580;   // px — resting width
const CARD_HOVER = 860;  // px — expanded width (adds ~280px for preview image)
const IMG_WIDTH = 260;   // px — preview image column width

function CaseStudyCard({ item }: { item: CaseStudy }) {
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ── MOBILE LAYOUT ── */
  if (isMobile) {
    return (
      <div
        style={{ width: "90vw", minWidth: "90vw", maxWidth: "90vw" }}
        className="border border-gray-200 rounded-xl flex flex-col bg-white snap-center flex-shrink-0 overflow-hidden cursor-pointer shadow-sm"
      >
        {/* Top section: title, tags, logo */}
        <div className="flex flex-col p-6 sm:p-7 gap-5">
          <h3 className="text-[21px] sm:text-[24px] font-semibold text-gray-900 leading-snug">
            {item.title}
          </h3>

          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag.label}
                className={`text-[15px] font-medium px-4 py-1.5 rounded-full border ${
                  tag.highlighted
                    ? "bg-purple-50 text-[#5B21B6] border-purple-200"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* Logo */}
          <div className="h-10 flex items-center">
            {item.logoText ? (
              <span className="text-xl font-bold tracking-tight text-gray-900">
                {item.logoText}
              </span>
            ) : item.logoImg ? (
              <LogoImage
                src={item.logoImg}
                alt={item.logoAlt}
                fallback={item.logoFallback}
              />
            ) : null}
          </div>
        </div>

        {/* Divider + Quote section */}
        <div className="border-t border-gray-200 px-6 sm:px-7 py-5 sm:py-6 flex flex-col gap-3">
          <p className="text-[16px] text-gray-600 leading-relaxed line-clamp-3">
            &ldquo;{item.quote}&rdquo;
          </p>

          {item.authorName && (
            <p className="text-[16px] font-semibold text-gray-900 leading-tight">
              {item.authorName}
            </p>
          )}
          <p className="text-[15px] text-gray-500 leading-tight">
            {item.authorTitle}
          </p>

          {/* Author photo — large, at the bottom */}
          {item.hasPhoto && item.photoUrl ? (
            <div className="w-36 h-40 rounded-lg overflow-hidden mt-2 bg-purple-50">
              <img
                src={item.photoUrl}
                alt={item.authorName ?? "Author"}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-36 h-40 rounded-lg overflow-hidden mt-2 bg-purple-50 flex items-center justify-center">
              <PlaceholderAvatar />
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ── DESKTOP LAYOUT (unchanged) ── */
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minWidth: hovered ? `${CARD_HOVER}px` : `${CARD_BASE}px`,
        maxWidth: hovered ? `${CARD_HOVER}px` : `${CARD_BASE}px`,
        transition: "min-width 350ms ease, max-width 350ms ease",
      }}
      className="border border-gray-200 rounded-sm flex flex-col bg-white snap-start flex-shrink-0 overflow-hidden cursor-pointer"
    >
      {/* ── TOP SECTION: text content + expanding preview image ── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: always-visible content */}
        <div className="flex flex-col p-10 flex-1 min-w-0">
          <h3 className="text-3xl font-semibold text-gray-900 leading-snug mb-6">
            {item.title}
          </h3>

          <div className="flex flex-wrap gap-2 mb-10">
            {item.tags.map((tag) => (
              <span
                key={tag.label}
                className={`text-[15px] font-medium px-4 py-1.5 rounded-full border ${
                  tag.highlighted
                    ? "bg-purple-50 text-[#5B21B6] border-purple-200"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* Logo pushed to bottom of this column */}
          <div className="h-12 flex items-center mt-auto">
            {item.logoText ? (
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                {item.logoText}
              </span>
            ) : item.logoImg ? (
              <LogoImage
                src={item.logoImg}
                alt={item.logoAlt}
                fallback={item.logoFallback}
              />
            ) : null}
          </div>
        </div>

        {/* Right: preview image — expands to fill added width */}
        <div
          style={{
            width: hovered ? `${IMG_WIDTH}px` : "0px",
            minWidth: hovered ? `${IMG_WIDTH}px` : "0px",
            transition: "width 350ms ease, min-width 350ms ease",
            opacity: hovered ? 1 : 0,
          }}
          className="relative flex-shrink-0 overflow-hidden"
        >
          <img
            src={item.previewImg}
            alt="Case study preview"
            className="w-full h-full object-cover"
            style={{ width: `${IMG_WIDTH}px` }}
          />
          {/* "View case study" pill */}
          <div className="absolute top-5 right-5 bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
            <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">
              View case study
            </span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-gray-900 flex-shrink-0"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </div>
      </div>

      {/* ── BOTTOM SECTION: divider + quote ── */}
      <div className="border-t border-gray-200 px-10 py-7">
        <div className="flex gap-5 items-start">
          {/* Avatar */}
          <div className="min-w-[80px] w-20 h-[90px] rounded bg-purple-100 overflow-hidden flex items-center justify-center flex-shrink-0">
            {item.hasPhoto && item.photoUrl ? (
              <img
                src={item.photoUrl}
                alt={item.authorName ?? "Author"}
                className="w-full h-full object-cover"
              />
            ) : (
              <PlaceholderAvatar />
            )}
          </div>

          {/* Quote + Author */}
          <div className="flex-1 min-w-0">
            <p className="text-[18px] text-gray-600 leading-relaxed mb-3">
              &ldquo;{item.quote}&rdquo;
            </p>
            {item.authorName && (
              <p className="text-[16px] font-semibold text-gray-900 leading-tight">
                {item.authorName}
              </p>
            )}
            <p className="text-[16px] text-gray-500 leading-tight">
              {item.authorTitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -620 : 620,
      behavior: "smooth",
    });
  };

  return (
    <section id="case-studies" className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-12 px-5 sm:px-10 lg:px-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Real-world impact of AI agents
          </h2>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button className="px-5 py-2.5 border border-gray-300 rounded-md text-base font-medium text-gray-900 bg-white hover:bg-gray-50 whitespace-nowrap cursor-pointer">
              All case studies
            </button>
            <button
              onClick={() => scroll("left")}
              className="w-11 h-11 flex items-center justify-center border border-gray-300 rounded-md bg-white hover:bg-gray-50 cursor-pointer"
            >
              <ChevronLeft size={22} className="text-gray-600" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-11 h-11 flex items-center justify-center border border-gray-300 rounded-md bg-white hover:bg-gray-50 cursor-pointer"
            >
              <ChevronRight size={22} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-[5vw] sm:px-10 lg:px-16"
        >
          {caseStudies.map((item, i) => (
            <CaseStudyCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}