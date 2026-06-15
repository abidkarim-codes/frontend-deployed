"use client";

const services = [
  {
    id: "ai",
    label: "AI & Data Innovation",
    tags: ["Generative AI Consulting", "AI Agents", "AI Workshops", "AI Software Development", "Data Science", "Business Intelligence"],
    color: "#2563EB",
  },
  {
    id: "eng",
    label: "Engineering",
    tags: ["Software Dev", "Product Design", "Testing & QA", "System Architecture"],
    color: "#7C3AED",
  },
  {
    id: "cloud",
    label: "Cloud & Security",
    tags: ["DevOps", "Cloud Cost Optimization", "Cloud Engineering", "Cloud Migration", "Cloud Security", "App Security", "Data Security"],
    color: "#0891B2",
  },
  {
    id: "strategy",
    label: "Strategy Consulting",
    tags: ["IT Strategy", "Digital Transformation", "Technology Advisory", "Workshops"],
    color: "#4F46E5",
  },
];

function SparkleIcon({ color, id }: { color: string; id: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id={`glow-rest-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="40%" stopColor={color} stopOpacity="0.6" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`glow-hover-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.9" />
          <stop offset="50%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <filter id={`blur-rest-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`blur-hover-${id}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id={`blur-shape-hover-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <g className="sparkle-rest">
        <ellipse cx="100" cy="90" rx="54" ry="54"
          fill={`url(#glow-rest-${id})`}
          filter={`url(#blur-rest-${id})`}
          opacity="0.5"
        />
        <path
          d="M100 30 C100 30 106 78 148 100 C106 122 100 170 100 170 C100 170 94 122 52 100 C94 78 100 30 100 30Z"
          fill={color}
          opacity="0.95"
        />
      </g>

      <g className="sparkle-hover">
        <ellipse cx="100" cy="95" rx="72" ry="72"
          fill={`url(#glow-hover-${id})`}
          filter={`url(#blur-hover-${id})`}
          opacity="0.9"
        />
        <path
          d="M100 28 C100 28 108 80 154 100 C108 120 100 172 100 172 C100 172 92 120 46 100 C92 80 100 28 100 28Z"
          fill={color}
          opacity="0.75"
          filter={`url(#blur-shape-hover-${id})`}
        />
      </g>
    </svg>
  );
}

export default function OurServices() {
  return (
    <section className="our-services-section bg-white py-24 md:py-32">
      <style>{`
        /* Grid: 4 equal columns, no scrolling */
        .our-services-section .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }

        /* Fixed-size card shell */
        .our-services-section .service-card {
          position: relative;
          height: 500px;
          overflow: hidden;
        }

        /* Inner fills card exactly */
        .our-services-section .service-card-inner {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 40px 32px 36px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-right: none;
          overflow: hidden;
          transition: box-shadow 0.4s ease, border-radius 0.4s ease;
        }
        .our-services-section .service-card:last-child .service-card-inner {
          border-right: 1px solid #e5e7eb;
        }

        .our-services-section .service-card:hover .service-card-inner {
          box-shadow: 0 20px 50px -10px rgba(0,0,0,0.10);
          border-radius: 20px;
          border: 1px solid #e5e7eb;
          z-index: 10;
        }

        /* Icon */
        .our-services-section .icon-wrap {
          width: 160px;
          height: 160px;
          flex-shrink: 0;
          margin-left: -12px;
        }

        /* Sparkle states */
        .our-services-section .sparkle-rest {
          transition: opacity 0.4s ease;
          opacity: 1;
        }
        .our-services-section .sparkle-hover {
          transition: opacity 0.4s ease;
          opacity: 0;
        }
        .our-services-section .service-card:hover .sparkle-rest { opacity: 0; }
        .our-services-section .service-card:hover .sparkle-hover { opacity: 1; }

        /* Spacer */
        .our-services-section .svc-spacer { flex: 1; }

        /* Label */
        .our-services-section .svc-label {
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
          line-height: 1.2;
          flex-shrink: 0;
        }

        /* Pills */
        .our-services-section .svc-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          flex-shrink: 0;
          margin-top: 16px;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.35s ease, transform 0.35s ease;
          pointer-events: none;
        }
        .our-services-section .service-card:hover .svc-pills {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .our-services-section .svc-pill {
          background: #ffffff;
          border: 1.5px solid #d1d5db;
          border-radius: 9999px;
          padding: 8px 18px;
          font-size: 14px;
          font-weight: 500;
          color: #374151;
          white-space: nowrap;
          transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
        }
        .our-services-section .svc-pill:hover {
          border-color: #2563EB;
          color: #2563EB;
          background: #eff6ff;
        }

        /* Header */
        .our-services-section .section-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding: 0 56px;
          margin-bottom: 64px;
        }

        @media (max-width: 1024px) {
          .our-services-section .services-grid { grid-template-columns: repeat(2, 1fr); }
          .our-services-section .service-card:nth-child(2) .service-card-inner { border-right: 1px solid #e5e7eb; }
        }
        @media (max-width: 640px) {
          .our-services-section .services-grid { grid-template-columns: 1fr; }
          .our-services-section .service-card-inner { border-right: 1px solid #e5e7eb !important; }
          .our-services-section .section-header { padding: 0 24px; }
          .our-services-section .svc-label { font-size: 20px; }
        }
      `}</style>

      {/* Header */}
      <div className="section-header max-w-[1800px] mx-auto">
        <h2 style={{ fontFamily: "sans-serif", fontWeight: 800, fontSize: "clamp(32px,4vw,56px)", lineHeight: 1.1, color: "#0f172a" }}>
          Our services
        </h2>
        <a
          href="/services"
          className="inline-flex items-center gap-2 border border-gray-300 text-gray-800 text-[15px] font-medium px-6 py-3 rounded-md hover:border-blue-600 hover:text-blue-600 transition-colors whitespace-nowrap mt-2"
        >
          View all services
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Static 4-column grid */}
      <div className="services-grid">
        {services.map((svc) => (
          <div key={svc.id} className="service-card">
            <div className="service-card-inner">
              <div className="icon-wrap">
                <SparkleIcon color={svc.color} id={svc.id} />
              </div>

              <div className="svc-spacer" />

              <div className="svc-label">{svc.label}</div>

              <div className="svc-pills">
                {svc.tags.map((tag) => (
                  <span key={tag} className="svc-pill">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}