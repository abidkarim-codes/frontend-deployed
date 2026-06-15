"use client";
import React, { useEffect, useRef } from "react";

export default function ContactPage() {
  const dotsSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = dotsSvgRef.current;
    if (!svg || svg.childNodes.length > 0) return;

    const W = 1200, H = 900;
    const cols = 20, rows = 16;
    const sX = W / cols, sY = H / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = sX * 0.5 + c * sX;
        const cy = sY * 0.5 + r * sY;
        const dx = (c - cols * 0.5) / cols;
        const dy = (r - rows * 0.5) / rows;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const opacity = Math.max(0.05, 0.6 - dist * 1.4);
        const radius = dist < 0.25 ? 6 : dist < 0.45 ? 4 : 2.5;

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", cx.toString());
        circle.setAttribute("cy", cy.toString());
        circle.setAttribute("r", radius.toString());
        circle.setAttribute("fill", "#A78BFA");
        circle.setAttribute("opacity", opacity.toFixed(2));
        svg.appendChild(circle);
      }
    }
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center py-20 px-5 sm:px-8 lg:px-10"
      style={{
        background: "linear-gradient(135deg, #3B0764 0%, #5B21B6 40%, #7C3AED 100%)",
      }}
    >
      {/* Radial glow — mirrors slide-1::before */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          top: "-20%",
          right: "-5%",
          width: "70%",
          height: "140%",
          background: "radial-gradient(ellipse at center, rgba(139,92,246,0.45) 0%, transparent 65%)",
        }}
      />

      {/* Dot grid */}
      <div className="absolute inset-0 z-0">
        <svg
          ref={dotsSvgRef}
          viewBox="0 0 1200 900"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

        {/* ── LEFT COLUMN ── */}
        <div className="flex flex-col justify-between h-full">
          <div>
            <h1 className="font-syne font-extrabold text-white leading-[1.05] tracking-tight mb-12 text-[clamp(44px,5vw,72px)]">
              Let's get in touch.
            </h1>

            <h3 className="text-white/90 text-[18px] md:text-[22px] font-semibold mb-8">
              What happens next?
            </h3>

            {/* Timeline */}
            <div className="relative border-l border-purple-300/20 ml-2.5 space-y-10">

              {/* Step 1 */}
              <div className="relative pl-10">
                <div
                  className="absolute -left-[13px] top-0.5 py-1 text-[#A78BFA]"
                  style={{ background: "linear-gradient(135deg, #3B0764, #5B21B6)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </div>
                <h4 className="text-white font-bold text-[16px] md:text-[18px] mb-1.5 tracking-wide">
                  We review your request
                </h4>
                <p className="text-white/50 font-light text-[14px] md:text-[15px] leading-relaxed">
                  Our expert looks over your requirements and reaches out.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative pl-10">
                <div
                  className="absolute -left-[13px] top-0.5 py-1 text-[#A78BFA]"
                  style={{ background: "linear-gradient(135deg, #3B0764, #5B21B6)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M12 8v4" />
                    <path d="M12 16h.01" />
                  </svg>
                </div>
                <h4 className="text-white font-bold text-[16px] md:text-[18px] mb-1.5 tracking-wide">
                  We keep it private
                </h4>
                <p className="text-white/50 font-light text-[14px] md:text-[15px] leading-relaxed">
                  If needed, we sign an NDA to protect your information.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative pl-10">
                <div
                  className="absolute -left-[13px] top-0.5 py-1 text-[#A78BFA]"
                  style={{ background: "linear-gradient(135deg, #3B0764, #5B21B6)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
                <h4 className="text-white font-bold text-[16px] md:text-[18px] mb-1.5 tracking-wide">
                  We send a proposal
                </h4>
                <p className="text-white/50 font-light text-[14px] md:text-[15px] leading-relaxed">
                  You receive a clear proposal with timelines & estimates.
                </p>
              </div>
            </div>
          </div>

          {/* Recognized By */}
          <div className="mt-16 lg:mt-0 lg:pt-24 flex flex-col gap-4">
            <div className="text-[10px] sm:text-[11px] tracking-[0.12em] text-white/40 uppercase font-medium">
              Recognized by
            </div>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 opacity-70 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-2">
                <div className="bg-white/10 rounded text-[10px] font-extrabold text-white leading-tight px-1.5 py-0.5 border border-white/10">
                  Inc.<br />5000
                </div>
              </div>
              <span className="text-white text-[19px] italic font-serif">Forbes</span>
              <div className="text-white flex items-center gap-1">
                <span className="text-[20px] font-black">M</span>
                <div className="text-[11px] font-extrabold tracking-wide leading-tight">
                  INSPIRING<br />
                  <span className="font-normal tracking-[0.08em] text-[9px]">WORKPLACES</span>
                </div>
              </div>
              <div className="flex items-center gap-2 border border-white/20 rounded px-2 py-1 text-white">
                <span className="font-black text-[14px]">FT</span>
                <span className="text-[11px] font-semibold leading-tight">FINANCIAL<br />TIMES</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: FORM CARD ── */}
        <div className="bg-white rounded-md p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] border border-white/10">
          <form className="flex flex-col gap-4">

            <div className="relative">
              <select className="w-full bg-purple-50/50 border border-purple-100 text-slate-800 text-[15px] rounded-md px-4 py-3.5 appearance-none focus:outline-none focus:ring-2 focus:ring-purple-800/20 focus:border-purple-800 transition-all cursor-pointer">
                <option value="">How can we help you?</option>
                <option value="ai">AI Solutions</option>
                <option value="software">Custom Software</option>
                <option value="ops">Business Operations</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-purple-400">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name *"
                required
                className="w-full bg-purple-50/50 border border-purple-100 text-slate-900 placeholder:text-slate-400 text-[15px] rounded-md px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-purple-800/20 focus:border-purple-800 transition-all"
              />
              <input
                type="text"
                placeholder="Last Name *"
                required
                className="w-full bg-purple-50/50 border border-purple-100 text-slate-900 placeholder:text-slate-400 text-[15px] rounded-md px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-purple-800/20 focus:border-purple-800 transition-all"
              />
            </div>

            <input
              type="email"
              placeholder="Work Email *"
              required
              className="w-full bg-purple-50/50 border border-purple-100 text-slate-900 placeholder:text-slate-400 text-[15px] rounded-md px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-purple-800/20 focus:border-purple-800 transition-all"
            />

            <textarea
              placeholder="Describe your project"
              rows={4}
              className="w-full bg-purple-50/50 border border-purple-100 text-slate-900 placeholder:text-slate-400 text-[15px] rounded-md px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-purple-800/20 focus:border-purple-800 transition-all resize-none"
            />

            <div className="flex flex-col gap-3 mt-2">
              <label className="flex items-start gap-3 text-[13px] text-slate-600 cursor-pointer group">
                <input
                  type="checkbox"
                  className="mt-0.5 w-4 h-4 rounded border-purple-200 text-purple-800 focus:ring-purple-800"
                />
                <span className="group-hover:text-purple-900 transition-colors">
                  I agree to receive marketing information and updates via email.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-4 bg-purple-800 text-white text-[16px] font-bold px-8 py-4 rounded-md hover:bg-purple-900 hover:shadow-xl hover:shadow-purple-800/30 transition-all duration-200 w-full sm:w-max"
            >
              Book Free Consultation
            </button>

            <p className="text-[11px] text-slate-400 mt-4 leading-relaxed uppercase tracking-wider font-medium">
              Secured by industry standard encryption.
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}