"use client";

import { useRef, useState, useEffect, MouseEvent } from "react";

// ---------- Type Definitions ----------
type Testimonial =
  | {
      type: "quote";
      image: string;
      quote: string;
      name: string;
      role: string;
    }
  | {
      type: "video";
      image: string;
      name: string;
      role: string;
    }; 

interface Story {
  id: number;
  href: string;
  title: string;
  tags: string[];
  caseImage: string;
  logo: React.ReactNode;
  testimonial: Testimonial;
}

// ---------- Component ----------
export default function FeaturedStories() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // ---------- Horizontal scroll by arrow buttons (Updated step step match width) ----------
  const scroll = (dir: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 680, behavior: "smooth" });
    }
  };

  // ---------- Convert vertical wheel to horizontal scroll ----------
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  const stories: Story[] = [
    {
      id: 1,
      href: "#",
      title: "Streamlined ABB's operations with Salesforce and Azure integration",
      tags: ["Machinery Manufacturing", "Salesforce Implementation"],
      caseImage:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      logo: (
        // Increased text size from text-5xl to text-6xl
        <div
          className="text-red-600 font-black text-6xl tracking-tighter"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          ABB
        </div>
      ),
      testimonial: {
        type: "quote",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
        quote:
          "tkxel shared our vision right from the get go, and helped us achieve the unthinkable. Their team was highly professional.",
        name: "Pam Chitwood",
        role: "Product Manager, ABB",
      },
    },
    {
      id: 2,
      href: "#",
      title: "23% increase in sales team productivity with a customized CSR system",
      tags: ["Manufacturing", "Engineering"],
      caseImage:
        "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      logo: (
        // Increased text size from text-3xl to text-4xl and svg dimensions
        <div
          className="font-bold text-4xl flex items-center gap-3 lowercase tracking-wide"
          style={{ color: "#8b5cf6" }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 12l10 10 10-10L12 2zm0 14.5L7.5 12 12 7.5 16.5 12 12 16.5z" />
          </svg>
          knowles
        </div>
      ),
      testimonial: {
        type: "video",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
        name: "Nick Drogo",
        role: "Global Director IT, Knowles",
      },
    },
    {
      id: 3,
      href: "#",
      title: "Drives 5X Revenue Growth Through Seamless Digital Transformation",
      tags: ["Food & Beverages", "Digital Transformation"],
      caseImage:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      logo: (
        // Increased text size from text-2xl to text-3xl
        <div className="text-slate-800 font-black text-3xl uppercase tracking-[0.2em]">
          ALLIANCE
        </div>
      ),
      testimonial: {
        type: "quote",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
        quote:
          "tkxel modernized our POS for food industry, unified ordering channels, reduced manual work, and increased online sales.",
        name: "Sarah Jenkins",
        role: "Director of Technology",
      },
    },
    {
      id: 4,
      href: "#",
      title:
        "Developed a fully integrated enterprise mobility solution for top IP litigation firm",
      tags: ["Legal Services", "Engineering"],
      caseImage:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      logo: (
        // Increased text size from text-xl to text-2xl
        <div className="text-slate-700 font-black text-2xl uppercase tracking-[0.15em]">
          STERNE KESSLER
        </div>
      ),
      testimonial: {
        type: "quote",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
        quote:
          "tkxel built a docketing app with an intuitive UI, helping attorneys track 10,000+ patent systems efficiently.",
        name: "Robert K Burger",
        role: "COO, Sterne Kessler",
      },
    },
    {
      id: 5,
      href: "#",
      title:
        "Standardizing global e-commerce operations across 30+ countries with centralized platform architecture",
      tags: ["E-Commerce", "Engineering"],
      caseImage:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      logo: (
        // Increased text size from text-4xl to text-5xl
        <div className="text-green-600 font-extrabold text-5xl tracking-tight">
          Groupon
        </div>
      ),
      testimonial: {
        type: "quote",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
        quote:
          "Their expertise in digital solutions transformed our platform and made our global operations run smoothly.",
        name: "Umair Bashir",
        role: "Director, Groupon",
      },
    },
    {
      id: 6,
      href: "#",
      title: "60% reduced customer response times with an AI-powered assistant",
      tags: ["Corporate Services", "Artificial Intelligence"],
      caseImage:
        "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      logo: (
        // Increased text size from text-3xl to text-4xl
        <div className="text-sky-700 font-black text-4xl tracking-wide uppercase">
          BBJ LaTavola
        </div>
      ),
      testimonial: {
        type: "video",
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
        name: "Don Sgouridis",
        role: "CIO, BBJ LaTavola",
      },
    },
  ];

  return (
    // Scaled up section padding bounds (py-24 md:py-36 -> py-32 md:py-44)
    <section className="bg-white py-32 md:py-44">
      <style jsx>{`
        .ss-scroll::-webkit-scrollbar {
          display: none;
        }
        .ss-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Scaled width up from 560px to 680px */
        .ss-card {
          width: 680px;
          min-width: 680px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          background: #fff;
          border-right: 1px solid #e5e7eb;
          border-bottom: 1px solid #e5e7eb;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.3s ease;
        }
        .ss-card:hover {
          box-shadow: 0 35px 80px rgba(0, 0, 0, 0.15);
          z-index: 10;
        }

        .ss-img-panel {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.35s ease;
          z-index: 2;
        }
        .ss-card:hover .ss-img-panel {
          opacity: 1;
          pointer-events: auto;
        }
        .ss-img-panel img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .ss-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.45) 0%,
            rgba(0, 0, 0, 0.1) 50%,
            transparent 100%
          );
        }

        /* Upscaled interactive view button dimension thresholds */
        .view-cs-btn {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.9);
          opacity: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          background: #fff;
          color: #1e1b4b;
          font-size: 17px;
          font-weight: 700;
          letter-spacing: 0.03em;
          padding: 18px 36px;
          border-radius: 999px;
          text-decoration: none;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
          transition: opacity 0.3s ease, transform 0.3s ease;
          white-space: nowrap;
        }
        .ss-card:hover .view-cs-btn {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        .view-cs-btn:hover {
          background: #f5f3ff;
        }

        /* Increased padding metrics across internal cards */
        .ss-top {
          padding: 48px 48px 36px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          position: relative;
          z-index: 1;
          background: #fff;
          transition: opacity 0.3s ease;
        }
        .ss-card:hover .ss-top {
          opacity: 0;
        }
        .ss-footer {
          padding: 36px 48px 48px;
          border-top: 1px solid #e5e7eb;
          min-height: 180px;
          display: flex;
          align-items: flex-start;
          position: relative;
          z-index: 1;
          background: #fff;
          transition: opacity 0.3s ease;
        }
        .ss-card:hover .ss-footer {
          opacity: 0;
        }
      `}</style>

      <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            {/* Tagline text scale shifted text-sm -> text-base */}
            <p
              className="text-base font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color: "#7c3aed" }}
            >
              Client Success
            </p>
            {/* Header viewport clamp increased from 32px-56px up to 40px-72px */}
            <h2 className="font-extrabold text-black text-[clamp(40px,6vw,72px)] leading-[1.05] tracking-tight">
              Featured success stories.
            </h2>
          </div>
          
          {/* Controls - Enlarged Action Buttons */}
          <div className="flex items-center gap-4">
            <a
              href="/our-customers"
              className="text-base font-bold px-8 py-4 rounded text-gray-800 transition-colors shrink-0"
              style={{ border: "1px solid #d1d5db" }}
              onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => {
                e.currentTarget.style.borderColor = "#7c3aed";
                e.currentTarget.style.color = "#7c3aed";
              }}
              onMouseLeave={(e: MouseEvent<HTMLAnchorElement>) => {
                e.currentTarget.style.borderColor = "#d1d5db";
                e.currentTarget.style.color = "#1f2937";
              }}
            >
              All case studies
            </a>
            {/* Control Arrows scaled from w-11 h-11 to w-14 h-14 */}
            <button
              onClick={() => scroll(-1)}
              className="w-14 h-14 flex items-center justify-center bg-white transition-colors shrink-0"
              style={{ border: "1px solid #d1d5db", borderRadius: "6px", color: "#9ca3af" }}
              onMouseEnter={(e: MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.borderColor = "#7c3aed";
                e.currentTarget.style.color = "#7c3aed";
              }}
              onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.borderColor = "#d1d5db";
                e.currentTarget.style.color = "#9ca3af";
              }}
            >
              <svg width="16" height="14" viewBox="0 0 13 11" fill="none" className="scale-125">
                <path
                  d="M12.5006 5.25068C12.5006 5.44959 12.4216 5.64035 12.2809 5.78101C12.1403 5.92166 11.9495 6.00068 11.7506 6.00068H2.56309L5.78309 9.22005C5.92399 9.36095 6.00314 9.55204 6.00314 9.7513C6.00314 9.95056 5.92399 10.1417 5.78309 10.2826C5.64219 10.4234 5.4511 10.5026 5.25184 10.5026C5.05258 10.5026 4.86149 10.4234 4.72059 10.2826L0.220591 5.78255C0.150671 5.71287 0.0951937 5.63008 0.0573397 5.53892C0.0194856 5.44775 0 5.35001 0 5.2513C0 5.15259 0.0194856 5.05485 0.0573397 4.96369C0.0951937 4.87252 0.150671 4.78973 0.220591 4.72005L4.72059 0.220051C4.79036 0.150286 4.87318 0.0949456 4.96433 0.0571892C5.05548 0.0194328 5.15318 0 5.25184 0C5.3505 0 5.4482 0.0194328 5.53935 0.0571892C5.6305 0.0949456 5.71333 0.150286 5.78309 0.220051C5.85286 0.289816 5.9082 0.372638 5.94595 0.46379C5.98371 0.554942 6.00314 0.652639 6.00314 0.751301C6.00314 0.849963 5.98371 0.94766 5.94595 1.03881C5.9082 1.12996 5.85286 1.21279 5.78309 1.28255L2.56309 4.50068H11.7506C11.9495 4.50068 12.1403 4.57969 12.2809 4.72035C12.4216 4.861 12.5006 5.05176 12.5006 5.25068Z"
                  fill="currentColor"
                />
              </svg>
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-14 h-14 flex items-center justify-center bg-white transition-colors shrink-0"
              style={{ border: "1px solid #d1d5db", borderRadius: "6px", color: "#374151" }}
              onMouseEnter={(e: MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.borderColor = "#7c3aed";
                e.currentTarget.style.color = "#7c3aed";
              }}
              onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.borderColor = "#d1d5db";
                e.currentTarget.style.color = "#374151";
              }}
            >
              <svg width="16" height="14" viewBox="0 0 13 11" fill="none" className="scale-125">
                <path
                  d="M12.2806 5.78318L7.78063 10.2832C7.63973 10.4241 7.44863 10.5032 7.24938 10.5032C7.05012 10.5032 6.85902 10.4241 6.71813 10.2832C6.57723 10.1423 6.49807 9.95118 6.49807 9.75193C6.49807 9.55267 6.57723 9.36157 6.71813 9.22068L9.9375 6.00255H0.75C0.551088 6.00255 0.360322 5.92353 0.21967 5.78288C0.0790177 5.64223 0 5.45146 0 5.25255C0 5.05364 0.0790177 4.86287 0.21967 4.72222C0.360322 4.58157 0.551088 4.50255 0.75 4.50255H9.9375L6.71937 1.28255C6.57848 1.14165 6.49932 0.950558 6.49932 0.751301C6.49932 0.552043 6.57848 0.360947 6.71937 0.220051C6.86027 0.0791546 7.05137 2.09952e-09 7.25062 0C7.44988 -2.09952e-09 7.64098 0.0791546 7.78187 0.220051L12.2819 4.72005C12.3518 4.78982 12.4073 4.87272 12.4451 4.96399C12.4829 5.05525 12.5023 5.15309 12.5022 5.25187C12.502 5.35066 12.4824 5.44845 12.4444 5.53962C12.4064 5.6308 12.3507 5.71357 12.2806 5.78318Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Scroll Track */}
        <div
          ref={scrollRef}
          className="ss-scroll flex overflow-x-auto"
          style={{ borderTop: "1px solid #e5e7eb", borderLeft: "1px solid #e5e7eb" }}
        >
          {stories.map((story) => (
            <div
              key={story.id}
              className="ss-card"
              onMouseEnter={() => setHoveredId(story.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Full-card image overlay */}
              <div className="ss-img-panel">
                <img src={story.caseImage} alt={story.title} />
                <div className="ss-img-overlay" />
                <a href={story.href} className="view-cs-btn">
                  View case study
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>

              {/* Top: Title + Tags + Logo */}
              <div className="ss-top">
                {/* Title typography scaled up from text-[26px] to text-3xl (30px) */}
                <h3 className="font-extrabold text-3xl text-slate-900 leading-snug mb-8">
                  {story.title}
                </h3>
                <div className="flex flex-wrap gap-2.5 mb-12">
                  {story.tags.map((tag, i) => (
                    <span
                      key={i}
                      // Increased internal padding and bumped tag text up to text-sm (14px)
                      className="px-5 py-2 text-sm font-semibold tracking-wide rounded-full"
                      style={
                        i === 0
                          ? { border: "1px solid #d1d5db", color: "#6b7280", background: "#fff" }
                          : { background: "#ede9fe", color: "#6d28d9" }
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto">{story.logo}</div>
              </div>

              {/* Footer: Testimonial */}
              <div className="ss-footer">
                {story.testimonial.type === "quote" ? (
                  <div className="flex gap-6">
                    {/* Expanded Avatar size thresholds from w-16 h-16 to w-20 h-20 */}
                    <img
                      src={story.testimonial.image}
                      alt={story.testimonial.name}
                      className="w-20 h-20 shrink-0 object-cover rounded-full shadow-sm"
                    />
                    <div className="flex flex-col justify-between gap-5">
                      {/* Scaled description copy from text-[16px] up to text-lg */}
                      <p className="text-lg text-slate-600 font-medium leading-relaxed">
                        &ldquo;{story.testimonial.quote}&rdquo;
                      </p>
                      <div>
                        {/* Name bumped up from text-[15px] to text-[17px] */}
                        <div className="text-[17px] font-bold text-slate-900">
                          {story.testimonial.name}
                        </div>
                        {/* Role bumped up from text-[13px] to text-sm */}
                        <div className="text-sm text-slate-500 mt-0.5">
                          {story.testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-6 items-center">
                    {/* Video Avatar frame scaled to w-20 h-20 */}
                    <div className="relative w-20 h-20 shrink-0 cursor-pointer">
                      <img
                        src={story.testimonial.image}
                        alt={story.testimonial.name}
                        className="w-full h-full object-cover rounded-full shadow-sm"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-full">
                        {/* Scaled overlay icon node container from w-9 h-9 to w-11 h-11 */}
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center pl-0.5 shadow"
                          style={{ background: "rgba(255,255,255,0.95)" }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="#7c3aed">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div>
                      {/* Sub-label text bumped to text-xs */}
                      <p className="text-xs tracking-widest text-slate-400 uppercase font-extrabold mb-1.5">
                        Watch Testimonial
                      </p>
                      <div className="text-[17px] font-bold text-slate-900">
                        {story.testimonial.name}
                      </div>
                      <div className="text-sm text-slate-500 mt-0.5">
                        {story.testimonial.role}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint label section layout scaled to text-sm */}
        <p className="mt-6 text-sm Regal text-slate-400 font-medium flex items-center gap-2 select-none">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          Scroll or drag to explore more stories
        </p>
      </div>
    </section>
  );
}