"use client";

import { useEffect, useRef } from "react";

interface Speaker {
  name: string;
  title: string;
  imagePlaceholder: string; // initials or image src
}

const speakers: Speaker[] = [
  {
    name: "Dr. Shahzad Cheema",
    title: "Chief AI Officer",
    imagePlaceholder: "SC",
  },
  {
    name: "Yasir Rizwan Saqib",
    title: "Chief Technology Officer",
    imagePlaceholder: "YR",
  },
];

export default function WebinarBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    // Staggered entrance animation via class toggle
    requestAnimationFrame(() => {
      el.classList.add("banner--visible");
    });
  }, []);

  return (
    <>
      <style>{`
        :root {
          --brand-purple-900: #3b0764;
          --brand-purple-800: #4a1d96;
          --brand-purple-700: #6d28d9;
          --brand-accent: #a78bfa;
          --brand-red: #ef4444;
          --white: #ffffff;
        }

        .webinar-banner {
          position: relative;
          width: 100%;
          background: linear-gradient(
            115deg,
            #3b0764 0%,
            #4a1d96 38%,
            #6d28d9 62%,
            #4a1d96 100%
          );
          overflow: hidden;
          border-radius: 16px;
          font-family: 'Syne', 'Segoe UI', sans-serif;
        }

        /* Radial glow behind speakers */
        .webinar-banner::before {
          content: "";
          position: absolute;
          right: -80px;
          top: -60px;
          width: 820px;
          height: 820px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,0.55) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Subtle grid overlay */
        .webinar-banner::after {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        /* ── Content layout ── */
        .banner__inner {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: stretch;
          justify-content: space-between;
          min-height: 520px;
          padding: 72px 72px 0 72px;
          gap: 40px;
        }

        /* ── Left copy pane ── */
        .banner__copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          max-width: 650px;
          padding-bottom: 72px;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.55s ease 0.1s, transform 0.55s ease 0.1s;
        }
        .banner--visible .banner__copy {
          opacity: 1;
          transform: translateY(0);
        }

        .banner__brand {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 28px;
        }

        .banner__logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-style: italic;
          font-size: 30px;
          color: var(--white);
          letter-spacing: -0.02em;
        }

        .banner__badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: #ef4444;
          color: var(--white);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 8px 18px;
          border-radius: 999px;
          box-shadow: 0 2px 14px rgba(239, 68, 68, 0.4);
        }

        .banner__badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: white;
          animation: pulse-dot 1.4s ease-in-out infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.7); }
        }

        .banner__title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(34px, 4.8vw, 60px);
          font-weight: 800;
          color: var(--white);
          line-height: 1.08;
          letter-spacing: -0.025em;
          margin: 0 0 42px 0;
        }

        .banner__title em {
          font-style: normal;
          color: var(--brand-accent);
        }

        .banner__cta {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          background: var(--white);
          color: #3b0764;
          font-size: 17px;
          font-weight: 700;
          letter-spacing: 0.01em;
          padding: 18px 34px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          width: fit-content;
          transition: background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
          box-shadow: 0 4px 24px rgba(0,0,0,0.2);
          text-decoration: none;
        }

        .banner__cta:hover {
          background: var(--brand-accent);
          color: var(--white);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(167,139,250,0.5);
        }

        .banner__cta-icon {
          width: 0;
          height: 0;
          border-top: 7px solid transparent;
          border-bottom: 7px solid transparent;
          border-left: 12px solid currentColor;
          flex-shrink: 0;
        }

        /* ── Right speakers pane ── */
        .banner__speakers {
          display: flex;
          align-items: flex-end;
          gap: 0;
          flex-shrink: 0;
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.6s ease 0.28s, transform 0.6s ease 0.28s;
        }
        .banner--visible .banner__speakers {
          opacity: 1;
          transform: translateY(0);
        }

        .banner__speaker {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          width: 260px;
        }

        .banner__speaker + .banner__speaker {
          margin-left: -8px; /* slight overlap */
        }

        /* Vertical divider between speakers */
        .banner__speaker + .banner__speaker::before {
          content: "";
          position: absolute;
          left: 0;
          top: 20%;
          bottom: 0;
          width: 1px;
          background: rgba(255,255,255,0.15);
        }

        .banner__speaker-avatar {
          width: 220px;
          height: 280px;
          border-radius: 14px 14px 0 0;
          overflow: hidden;
          background: linear-gradient(160deg, #8b5cf6 0%, #6d28d9 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 68px;
          font-weight: 800;
          color: rgba(255,255,255,0.3);
          letter-spacing: -0.04em;
          position: relative;
          flex-shrink: 0;
        }

        /* Gradient fade at bottom of avatar */
        .banner__speaker-avatar::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: linear-gradient(to bottom, transparent, rgba(109,40,217,0.6));
        }

        .banner__speaker-info {
          width: 100%;
          padding: 16px 20px 18px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(6px);
          border-top: 1px solid rgba(255,255,255,0.15);
        }

        .banner__speaker-name {
          font-size: 17px;
          font-weight: 700;
          color: var(--white);
          line-height: 1.2;
          margin-bottom: 5px;
        }

        .banner__speaker-title {
          font-size: 14px;
          color: rgba(255,255,255,0.7);
          font-weight: 400;
          letter-spacing: 0.01em;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .banner__inner {
            flex-direction: column;
            min-height: auto;
            padding: 44px 28px 0;
          }
          .banner__copy {
            padding-bottom: 36px;
            max-width: 100%;
          }
          .banner__title {
            font-size: clamp(26px, 6vw, 36px);
          }
          .banner__speakers {
            justify-content: center;
          }
          .banner__speaker {
            width: 180px;
          }
          .banner__speaker-avatar {
            width: 150px;
            height: 180px;
            font-size: 44px;
          }
          .banner__speaker-info {
            padding: 12px 14px;
          }
          .banner__speaker-name {
            font-size: 14px;
          }
          .banner__speaker-title {
            font-size: 11px;
          }
        }
      `}</style>

      <div className="webinar-banner" ref={bannerRef}>
        <div className="banner__inner">
          {/* ── Left: copy ── */}
          <div className="banner__copy">
            <div className="banner__brand">
              <span className="banner__logo">tkxel</span>
              <span className="banner__badge">
                <span className="banner__badge-dot" />
                Webinar
              </span>
            </div>

            <h1 className="banner__title">
              From <em>AI Pilot</em> to ROI:<br />
              How Growing Businesses<br />
              Can Make AI Work
            </h1>

            <a href="#watch" className="banner__cta">
              <span className="banner__cta-icon" />
              Watch now
            </a>
          </div>

          {/* ── Right: speakers ── */}
          <div className="banner__speakers">
            {speakers.map((speaker) => (
              <div key={speaker.name} className="banner__speaker">
                <div className="banner__speaker-avatar">
                  {speaker.imagePlaceholder}
                </div>
                <div className="banner__speaker-info">
                  <div className="banner__speaker-name">{speaker.name}</div>
                  <div className="banner__speaker-title">{speaker.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}