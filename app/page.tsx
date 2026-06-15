"use client";
import { useEffect, useRef, useState } from "react";
import SiteHeader from "../components/common/SiteHeaderModern";
import OurServices from "@/components/sections/home/OurServices";
import Clients from "@/components/sections/home/Clients";
import FeaturedStories from "@/components/sections/home/FeaturedStories";
import DigitalJourneyPage from "@/components/sections/home/CompanySuccess";
import Recognitions from "@/components/sections/home/CompanyRecognitions";
import WebinarBanner from "@/components/sections/home/Webinar";
import PartnersSection from "@/components/sections/home/Partners";
import InsightsSection from "@/components/sections/home/InsightSection";


const SLIDE_COUNT = 3;

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [exiting, setExiting] = useState<number | null>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const slidesWrapperRef = useRef<HTMLDivElement>(null);
  const transitioning = useRef(false);

  // Draw dots for slide 3
  useEffect(() => {
    if (current === 2) {
      const svg = document.getElementById("dotsBgSvg");
      if (svg && svg.childNodes.length === 0) {
        const cols = 12, rows = 10;
        const spacingX = 48, spacingY = 64;
        const startX = 30, startY = 40;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cx = startX + c * spacingX;
            const cy = startY + r * spacingY;
            const distFromCenter = Math.sqrt(
              Math.pow((c - cols * 0.5) / cols, 2) +
              Math.pow((r - rows * 0.5) / rows, 2)
            );
            const opacity = Math.max(0.08, 0.75 - distFromCenter * 1.2);
            const radius = distFromCenter < 0.3 ? 7 : distFromCenter < 0.5 ? 5 : 3;
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", cx.toString());
            circle.setAttribute("cy", cy.toString());
            circle.setAttribute("r", radius.toString());
            circle.setAttribute("fill", "#A78BFA");
            circle.setAttribute("opacity", opacity.toFixed(2));
            svg.appendChild(circle);
          }
        }
      }
    }
  }, [current]);

  // on-dark class for wrapper (dots/hint colour)
  useEffect(() => {
    const wrapper = slidesWrapperRef.current;
    if (!wrapper) return;
    wrapper.classList.toggle("on-dark", current === 0);
  }, [current]);

  function goTo(idx: number) {
    if (transitioning.current || idx === current) return;
    transitioning.current = true;
    setExiting(current);
    setCurrent(idx);
    hintRef.current?.classList.add("hidden");
    setTimeout(() => {
      setExiting(null);
      transitioning.current = false;
    }, 750);
  }

  function advance() {
    goTo((current + 1) % SLIDE_COUNT);
  }

  // Click / keyboard / auto-advance
  useEffect(() => {
    const sliderElement = slidesWrapperRef.current;

    function onSliderClick(e: MouseEvent) {
      const t = e.target as HTMLElement;
      if (t.closest("a,button,.tag,.dot,.indicators,header,.mobile-menu,.search-overlay,.whitepaper-card")) return;
      advance();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); advance(); }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo((current - 1 + SLIDE_COUNT) % SLIDE_COUNT);
      }
    }

    if (sliderElement) {
      sliderElement.addEventListener("click", onSliderClick);
    }
    document.addEventListener("keydown", onKeyDown);
    const timer = setInterval(advance, 7000);

    return () => {
      if (sliderElement) {
        sliderElement.removeEventListener("click", onSliderClick);
      }
      document.removeEventListener("keydown", onKeyDown);
      clearInterval(timer);
    };
  }, [current]);

  // Hide hint after 4s
  useEffect(() => {
    const t = setTimeout(() => hintRef.current?.classList.add("hidden"), 4000);
    return () => clearTimeout(t);
  }, []);

  const headerMode = current === 0 ? "dark" : "light";

  return (
    <>
      <SiteHeader mode={headerMode} />

      {/* Main Full-Screen Hero Wrapper */}
      <div className="relative h-screen w-full overflow-hidden bg-white">
        <div
          ref={slidesWrapperRef}
          className="slides-wrapper on-dark absolute inset-0 overflow-hidden"
        >
          {/* ── SLIDE 1 — Purple hero ── */}
          <section
            className={`slide slide-1 ${current === 0 ? "active" : ""} ${exiting === 0 ? "exit-up" : ""}`}
          >
            <div className="slide-inner relative h-full flex flex-col justify-center px-5 sm:px-8 lg:px-10 w-full max-w-[1800px] mx-auto pb-24 md:pb-32">
              <h1 className="font-syne font-extrabold text-white leading-[1.05] tracking-tight mb-4
                text-[clamp(36px,5.5vw,80px)] md:text-[clamp(52px,6vw,95px)] max-w-[min(700px,90vw)] md:max-w-[850px]">
                Engineering Precision.<br />Delivering Impact.
              </h1>
              <p className="text-white/80 font-light leading-relaxed mb-6
                text-[clamp(14px,1.6vw,17px)] md:text-[18px] max-w-[min(500px,85vw)] md:max-w-[580px]">
                We partner with businesses to transform operations, embed intelligent technology, and deliver custom software that creates measurable results.
              </p>
              <div>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-md border border-white/60 text-white text-base md:text-[20px] font-semibold bg-transparent hover:bg-white/10 hover:border-white transition-all duration-200 whitespace-nowrap"
                >
                  Let's Build Together
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="md:scale-110">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <div className="absolute bottom-10 left-5 sm:left-8 lg:left-10 right-5 sm:right-8 lg:right-10 flex flex-col gap-3">
                <div className="recognized-label text-[10px] sm:text-[11px] tracking-[0.12em] text-white/50 uppercase font-medium">
                  <span className="text-[15px] sm:text-[18px]">Recognized by</span>
                </div>
                <div className="flex flex-wrap items-center gap-6 sm:gap-10 opacity-85">
                  <div className="logo-badge flex items-center gap-2 font-bold text-lg md:text-2xl">
                    <div className="badge-icon flex items-center justify-center bg-white/20 rounded text-[12px] md:text-[16px] font-extrabold text-white leading-tight px-2.5 py-1">
                      Inc.<br />5000
                    </div>
                  </div>
                  <span className="text-white text-[22px] md:text-[28px] italic font-serif">Forbes</span>
                  <div className="text-white flex items-center gap-1">
                    <span className="text-[24px] md:text-[30px] font-black">M</span>
                    <div className="text-[15px] md:text-[18px] font-extrabold tracking-wide leading-tight">
                      INSPIRING<br /><span className="font-normal tracking-[0.08em] text-[12px] md:text-[14px]">WORKPLACES</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border border-white/40 rounded px-3 py-2 text-white">
                    <span className="font-black text-[18px] md:text-[22px]">FT</span>
                    <span className="text-[15px] md:text-[18px] font-semibold leading-tight">FINANCIAL<br />TIMES</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── SLIDE 2 — AI ── */}
          <section
            className={`slide slide-2 ${current === 1 ? "active" : ""} ${exiting === 1 ? "exit-up" : ""}`}
          >
            <div className="slide-inner relative h-full flex flex-col justify-center px-5 sm:px-8 lg:px-10 w-full max-w-[1800px] mx-auto pb-24 md:pb-32">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 w-full">
                <div className="max-w-[min(580px,90vw)] md:max-w-[750px]">
                  <h1 className="font-syne font-extrabold text-black leading-[1.05] tracking-tight mb-4
                    text-[clamp(34px,5vw,72px)] md:text-[clamp(48px,5.5vw,95px)]">
                    Reimagine your<br />business with AI.
                  </h1>
                  <p className="text-slate-700 font-normal leading-relaxed mb-6
                    text-[clamp(14px,1.5vw,16px)] md:text-[18px] max-w-[560px]">
                    Deployed helps businesses connect AI to real workflows and develop intelligent solutions that learn, adapt, and scale.
                  </p>
                  <div>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white text-black text-sm md:text-[15px] font-semibold border border-black/10 shadow-sm hover:bg-slate-50 transition-all duration-200 whitespace-nowrap"
                    >
                      Explore AI services
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="ml-1">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="whitepaper-card hidden lg:block w-[300px] shrink-0 bg-slate-900 text-white p-5 rounded-sm shadow-xl border border-white/5 transition-transform hover:scale-[1.02]">
                  <div className="bg-gradient-to-br from-indigo-900 to-purple-950 p-6 rounded-sm mb-4 border border-white/10">
                    <div className="text-[10px] tracking-wider text-purple-300 font-bold uppercase mb-2">Whitepaper</div>
                    <div className="text-[18px] font-bold leading-snug tracking-tight text-white">
                      C–Suite Guide to AI Businesses in 2026
                    </div>
                  </div>
                  <h4 className="text-[14px] font-semibold text-white/90 mb-1">C–Suite Guide to AI for Businesses in 2026</h4>
                  <a href="#" className="inline-flex items-center gap-1.5 text-[12px] font-medium text-purple-400 hover:text-purple-300 transition-colors">
                    Get the whitepaper
                    <span className="text-[14px]">→</span>
                  </a>
                </div>
              </div>
              <div className="absolute bottom-10 left-5 sm:left-8 lg:left-10 right-5 sm:right-8 lg:right-10 flex flex-col gap-3">
                <div className="services-label text-[10px] sm:text-[11px] tracking-[0.14em] text-slate-400 uppercase font-semibold">
                  <span className="text-[15px] sm:text-[18px]">Our Gen AI Services</span>
                </div>
                <div className="flex flex-wrap gap-2 md:gap-2.5 max-w-[850px]">
                  {[
                    "AI Agents", "GenAI Consulting", "AI Workshops", "AI PoC & MVP", "Intelligent Automation", "MLOps"
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="tag border border-slate-200 text-slate-800 rounded-full text-[16px] md:text-[20px] font-semibold bg-slate-50/50 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-all duration-200 cursor-pointer
                        px-5 py-2 md:px-7 md:py-3"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── SLIDE 3 — Ops ── */}
          <section
            className={`slide slide-3 ${current === 2 ? "active" : ""} ${exiting === 2 ? "exit-up" : ""}`}
          >
            {/* Dot grid background */}
            <div className="dots-bg">
              <svg viewBox="0 0 560 700" xmlns="http://www.w3.org/2000/svg" id="dotsBgSvg" className="w-full h-full" />
            </div>

            <div className="slide-inner relative h-full flex flex-col justify-center px-5 sm:px-8 lg:px-10 w-full max-w-[1800px] mx-auto pb-24 md:pb-32">
              <h1 className="font-syne font-extrabold text-black leading-[1.05] tracking-tight mb-4
                text-[clamp(30px,4.5vw,66px)] md:text-[clamp(48px,5.5vw,95px)] max-w-[min(620px,90vw)] md:max-w-[850px]">
                Streamline Business ops<br />with intelligent solutions
              </h1>
              <p className="text-slate-700 font-normal leading-relaxed mb-6
                text-[clamp(14px,1.5vw,16px)] md:text-[18px] max-w-[min(470px,85vw)] md:max-w-[580px]">
                Build smarter workflow systems that eliminate bottlenecks, enhance team efficiency, and deliver consistent, measurable results.
              </p>
              <div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-md bg-purple-800 text-white text-sm font-semibold border border-transparent hover:bg-purple-900 hover:shadow-lg hover:shadow-purple-800/30 transition-all duration-200 whitespace-nowrap mb-20"
                >
                  Let's Connect
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              {/* Clients — pinned bottom */}
              <div className="absolute bottom-10 left-5 sm:left-8 lg:left-10">
                <div className="text-[13px] font-bold text-black border-b border-gray-200 pb-2.5 mb-3 w-[260px] sm:w-[300px]">
                  Clients
                </div>
                <div className="flex items-center gap-6 sm:gap-8 mt-3">
                  <div className="text-[12px] sm:text-[13px] font-bold text-gray-800 tracking-wide">
                    SWATFAME
                    <small className="block text-[9px] font-normal uppercase text-gray-400 mt-1">Truth in Fashion</small>
                  </div>
                  <div className="text-gray-800 tracking-wide">
                    <div className="text-[13px] font-bold">Manufacturers</div>
                    <div className="text-[15px] sm:text-[17px] font-black tracking-wide">ALLIANCE</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Slide pagination indicators (Scoped absolutely inside hero container) */}
        <div className="indicators absolute right-5 bottom-10 md:right-10 md:bottom-10 z-10" id="indicators">
          {Array.from({ length: SLIDE_COUNT }).map((_, idx) => (
            <div
              key={idx}
              className={`dot${current === idx ? " active" : ""}`}
              onClick={(e) => { e.stopPropagation(); goTo(idx); }}
              role="button"
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="click-hint absolute bottom-5 left-1/2 -translate-x-1/2 z-10 md:text-[15px]" ref={hintRef}>
          Click anywhere to advance
        </div>
      </div>

      {/* ── Page Sections rendered below the fold ── */}
      <OurServices />
      <DigitalJourneyPage/>
      <FeaturedStories />

      <WebinarBanner />
 
      {/* <Clients /> */}
      <Recognitions />
      <PartnersSection />
      <InsightsSection />
    </>
  );
}