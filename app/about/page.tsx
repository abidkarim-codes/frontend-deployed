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
      {/* Adjusted positioning to stay anchored to the top text area */}
      <div className="absolute top-0 inset-x-0 h-[600px] flex items-center justify-center pointer-events-none z-0">
        <div className="w-[700px] h-[700px] rounded-full bg-purple-600/15 blur-[150px]" />
      </div>

      <div className="absolute -top-[280px] left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full border-[90px] border-purple-500/20 blur-[25px] pointer-events-none z-0" />

      <div className="absolute top-[300px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-violet-400/12 blur-[120px] pointer-events-none z-0" />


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