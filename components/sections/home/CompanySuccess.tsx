"use client";

import { useEffect, useRef } from "react";

export default function CompanySuccess() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Clone the logos for seamless infinite scroll
    const logos = container.innerHTML;
    container.innerHTML = logos + logos;

    let animationId: number;
    let scrollPos = 0;
    const speed = 0.5; // pixels per frame

    const animate = () => {
      if (!container) return;
      scrollPos += speed;
      
      // Reset scroll position when we've scrolled through one full set
      const singleSetWidth = container.scrollWidth / 2;
      if (scrollPos >= singleSetWidth) {
        scrollPos = 0;
      }
      
      container.style.transform = `translateX(-${scrollPos}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="w-full bg-purple-800 relative overflow-hidden border-y border-purple-900/50">
      {/* Optional wave pattern background */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: "url(/assets/patterns/journey_waves.svg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 sm:px-8 lg:px-10 py-20 lg:py-28">
        
        {/* Top headlines */}
        <div className="flex flex-col md:flex-row md:items-start justify-between w-full mb-14 md:mb-20">
          <h2 className="font-syne font-extrabold text-white text-[clamp(32px,4.5vw,56px)] md:text-[clamp(44px,5.5vw,72px)] leading-[1.05] tracking-tight max-w-[750px]">
            We're committed to lead your digital journey to success.
          </h2>
          <div className="flex flex-col items-start gap-5 pt-4 md:pt-3 max-w-[380px]">
            <p className="text-white/80 text-[15px] md:text-[18px] font-light leading-relaxed">
              We have a proven track record of building scalable software solutions for businesses.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-gray-100 text-purple-900 text-[15px] md:text-[16px] font-semibold px-7 py-3.5 rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-white/25 hover:-translate-y-0.5"
            >
              Work with us
              <svg 
                width="15" 
                height="15" 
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
        </div>

        {/* Mid-section stats */}
        <div className="flex flex-col md:flex-row flex-wrap w-full gap-8 md:gap-0 border-t border-t-white/10 md:border-t-0 md:border-l md:border-l-white/10 pl-0 md:pl-10">
          {/* Column 1 */}
          <div className="flex flex-col justify-start md:w-1/4 pt-8 md:pt-0 pb-8 md:pb-0 pr-0 md:pr-10 md:border-r md:border-r-white/10 text-white">
            <span className="font-extrabold text-[clamp(48px,9vw,96px)] md:text-[clamp(56px,9vw,110px)] leading-none tracking-tight">
              17<span style={{ color: "#A78BFA" }}>+</span>
            </span>
            <span className="text-[11px] sm:text-[13px] tracking-[0.14em] uppercase font-semibold text-white/70 mt-4">
              YEARS ON MARKET
            </span>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col justify-start md:w-1/4 pt-8 md:pt-0 pb-8 md:pb-0 pl-0 md:pl-10 pr-0 md:pr-10 md:border-r md:border-r-white/10 text-white">
            <span className="font-extrabold text-[clamp(48px,9vw,96px)] md:text-[clamp(56px,9vw,110px)] leading-none tracking-tight">
              800<span style={{ color: "#A78BFA" }}>+</span>
            </span>
            <span className="text-[11px] sm:text-[13px] tracking-[0.14em] uppercase font-semibold text-white/70 mt-4">
              PROFESSIONALS ON BOARD
            </span>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col justify-start md:w-1/4 pt-8 md:pt-0 pb-8 md:pb-0 pl-0 md:pl-10 pr-0 md:pr-10 md:border-r md:border-r-white/10 text-white">
            <span className="font-extrabold text-[clamp(48px,9vw,96px)] md:text-[clamp(56px,9vw,110px)] leading-none tracking-tight">
              73<span style={{ color: "#A78BFA" }}>%</span>
            </span>
            <span className="text-[11px] sm:text-[13px] tracking-[0.14em] uppercase font-semibold text-white/70 mt-4 leading-tight">
              CLIENTS RETURN FOR LONG-TERM
            </span>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col justify-start md:w-1/4 pt-8 md:pt-0 pb-8 md:pb-0 pl-0 md:pl-10 pr-0 text-white">
            <span className="font-extrabold text-[clamp(48px,9vw,96px)] md:text-[clamp(56px,9vw,110px)] leading-none tracking-tight text-[#A78BFA]">
              4
            </span>
            <span className="text-[11px] sm:text-[13px] tracking-[0.14em] uppercase font-semibold text-white/70 mt-4">
              GLOBAL OFFICES
            </span>
          </div>
        </div>

        {/* Bottom logo band - infinite scroll */}
        <div className="w-full mt-14 md:mt-20 border-t border-white/10 pt-10 overflow-hidden">
          <div 
            ref={scrollRef}
            className="flex items-center gap-12 opacity-90 whitespace-nowrap"
            style={{ willChange: "transform" }}
          >
            {/* First set of logos */}
            <div className="h-10 text-white flex items-center justify-center gap-2.5 font-bold text-xl md:text-2xl flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 4h16v16H4V4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              <span>LumaTax</span>
            </div>
            <div className="h-10 text-white font-black text-2xl md:text-3xl italic flex-shrink-0">SWAY</div>
            <div className="h-10 text-white flex items-center gap-2.5 font-bold text-base md:text-lg flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zM19.88 9.5c.07.16.12.33.12.5 0 2.21-1.79 4-4 4h-1v1c0 1.1-.9 2-2 2H9v1c0 1.1.9 2 2 2v-1.93c3.95-.49 7-3.85 7-7.93 0-.62-.08-1.21-.21-1.79L15 9.5h4.88z" fill="currentColor"></path>
              </svg>
              <span>Southern</span>
            </div>
            <div className="h-10 text-white font-bold text-xl md:text-2xl flex-shrink-0">cireson</div>
            <div className="h-10 text-white font-black text-2xl md:text-3xl italic flex items-center gap-2 flex-shrink-0">
              <span>marlee</span>
              <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#A78BFA]"></div>
            </div>
            <div className="h-10 text-white font-bold text-base md:text-lg flex items-center gap-2 flex-shrink-0">
              <span>futurpreneur</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#A78BFA]">
                <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z"></path>
              </svg>
            </div>
            <div className="h-10 text-white font-black text-2xl md:text-3xl flex gap-1.5 flex-shrink-0">
              <span>BBJ</span> <span>LATAW</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}