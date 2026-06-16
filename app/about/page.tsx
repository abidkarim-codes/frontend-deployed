import CompanyStory from "@/components/sections/about/CompanyStory";
import GlobalFootprint from "@/components/sections/about/GlobalFootPrint";
import Memories from "@/components/sections/about/Memories";
import NextMove from "@/components/sections/about/NextMove";
import PartnershipModels from "@/components/sections/about/PartnershipModel";
import WhoWeAre from "@/components/sections/about/WhoWeAre";

export default function AboutHero() {
  return (
    // 1. Changed to flex-col and used padding (pt/pb) instead of a hard h-[55vh] 
    // to allow natural document flow for components added below.
    <section className="relative overflow-hidden bg-white pt-20 md:pt-32 pb-16 flex flex-col items-center w-full">
      
      {/* --- BACKGROUND GLOWS --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-[700px] pointer-events-none overflow-hidden z-0">
        <svg 
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] opacity-80 blur-[40px]" 
          viewBox="0 0 1200 700" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M 200 -100 C 200 500, 1000 500, 1000 -100" 
            stroke="url(#purple_horseshoe_grad_about)" 
            strokeWidth="180" 
            strokeLinecap="round" 
          />
          <defs>
            <linearGradient id="purple_horseshoe_grad_about" x1="200" y1="-100" x2="1000" y2="700" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#4c1d95" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>


      {/* --- HERO TEXT CONTENT --- */}
      {/* Kept relative z-10 so it sits cleanly above the background glows */}
      <div className="relative z-10 text-center max-w-5xl px-6 mb-16 md:mb-24">
        <p className="uppercase tracking-[0.2em] text-purple-600 text-xs md:text-sm font-semibold mb-6">
          ABOUT US
        </p>

        <h1 className="font-black text-gray-900 leading-[1.1] tracking-[-0.03em] text-[36px] md:text-[48px] lg:text-[60px]">
          We engineer intelligent systems
          <br />
          for lasting business value
        </h1>

        {/* Accent underline */}
        <div className="w-20 h-1 bg-purple-600 mx-auto mt-8 rounded-full" />
      </div>


      {/* --- MEMORIES MARQUEE COMPONENT --- */}
      {/* Sits naturally underneath the text block in the DOM flow */}
      <div className="w-full relative z-10">
        <Memories />
        <WhoWeAre />
        <CompanyStory />
        <PartnershipModels></PartnershipModels>
        <GlobalFootprint />
        <NextMove />
      </div>

    </section>
  );
}