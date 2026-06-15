import React from "react";

// SVG badge components — monochrome white, circle outline style
function Inc5000Badge() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
      <circle cx="50" cy="50" r="47" stroke="white" strokeWidth="1.5" />
      <text x="50" y="38" textAnchor="middle" fill="white" fontSize="7" fontWeight="600" letterSpacing="2" fontFamily="sans-serif">AMERICA'S FASTEST-GROWING</text>
      <text x="50" y="54" textAnchor="middle" fill="white" fontSize="22" fontWeight="900" fontFamily="sans-serif">Inc.</text>
      <text x="50" y="67" textAnchor="middle" fill="white" fontSize="16" fontWeight="900" fontFamily="sans-serif">5000</text>
      <text x="50" y="78" textAnchor="middle" fill="white" fontSize="6" letterSpacing="1.5" fontFamily="sans-serif">PRIVATE COMPANIES</text>
    </svg>
  );
}

function ForbesBadge() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
      <circle cx="50" cy="50" r="47" stroke="white" strokeWidth="1.5" />
      <text x="50" y="37" textAnchor="middle" fill="white" fontSize="6.5" letterSpacing="2" fontFamily="sans-serif">2019</text>
      <text x="50" y="46" textAnchor="middle" fill="white" fontSize="6" letterSpacing="1" fontFamily="sans-serif">OFFICIAL MEMBER</text>
      <text x="50" y="61" textAnchor="middle" fill="white" fontSize="20" fontWeight="900" fontFamily="serif" fontStyle="italic">Forbes</text>
      <text x="50" y="71" textAnchor="middle" fill="white" fontSize="6" letterSpacing="1" fontFamily="sans-serif">Coaches</text>
      <text x="50" y="80" textAnchor="middle" fill="white" fontSize="6" letterSpacing="1" fontFamily="sans-serif">Council</text>
    </svg>
  );
}

function IsoBadge() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
      <circle cx="50" cy="50" r="47" stroke="white" strokeWidth="1.5" />
      <text x="50" y="28" textAnchor="middle" fill="white" fontSize="5.5" letterSpacing="1" fontFamily="sans-serif">International Organization for</text>
      <text x="50" y="36" textAnchor="middle" fill="white" fontSize="5.5" letterSpacing="1" fontFamily="sans-serif">Standardization</text>
      <circle cx="50" cy="52" r="12" stroke="white" strokeWidth="1.2" />
      <ellipse cx="50" cy="52" rx="6" ry="12" stroke="white" strokeWidth="1.2" />
      <line x1="38" y1="52" x2="62" y2="52" stroke="white" strokeWidth="1.2" />
      <text x="50" y="78" textAnchor="middle" fill="white" fontSize="14" fontWeight="900" fontFamily="sans-serif">ISO</text>
      <text x="50" y="90" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" fontFamily="sans-serif">9001</text>
    </svg>
  );
}

const badges = [
  <Inc5000Badge key="inc1" />,
  <ForbesBadge key="forbes1" />,
  <IsoBadge key="iso1" />,
  <IsoBadge key="iso2" />,
  <Inc5000Badge key="inc2" />,
  <ForbesBadge key="forbes2" />,
];

export default function TopSection() {
  return (
    <section
      className="relative w-full min-h-[520px] md:min-h-[680px] lg:min-h-[760px] flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #2e1065 0%, #4c1d95 30%, #5b21b6 55%, #6d28d9 80%, #7c3aed 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 80% at 75% 35%, rgba(167,139,250,0.35) 0%, transparent 70%)",
        }}
      />

      {/* 
        Increased overall padding:
        - Vertical padding bumped from py-28 to py-36
        - Horizontal padding cushioned slightly more (lg:pl-20) to ground the near-left look
      */}
      <div className="relative z-10 w-full px-5 sm:px-8 md:px-16 lg:pl-20 lg:pr-20 py-20 md:py-28 lg:py-36 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        
        {/* Left Hand: Content Block */}
        <div className="lg:col-span-8 xl:col-span-7 space-y-6 md:space-y-8 lg:space-y-10">
          <p className="text-white text-sm font-bold tracking-[0.25em] uppercase opacity-95">
            Our Services
          </p>
          
          {/* Main Title: Decreased font size just a bit from text-5xl/7xl to text-4xl/6xl */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] tracking-tight">
            Services that power growth, not just delivery
          </h1>
          
          <p className="text-purple-100 text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl opacity-90">
            Partner with us across AI, cloud, engineering, and product to build reliable digital solutions that grow with your business.
          </p>
          
          <div className="pt-2">
            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-gray-900 text-sm md:text-base font-bold px-6 md:px-8 py-3.5 md:py-4 shadow-lg hover:bg-purple-50 transition-colors cursor-pointer">
              Talk to an expert
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none" className="mt-0.5">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Hand: Grid allocation */}
        <div className="lg:col-span-4 xl:col-span-5 grid grid-cols-3 gap-3 sm:gap-5 lg:gap-6 w-full place-items-center lg:justify-items-end">
          {badges.map((badge, i) => (
            <div 
              key={i} 
              className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] lg:w-[120px] lg:h-[120px] opacity-90 hover:opacity-100 transition-all duration-300 hover:scale-105"
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}