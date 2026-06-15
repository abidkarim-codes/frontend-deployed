import React from 'react';

interface StatItem {
  number: string;
  suffix: string;
  description: string;
}

const STATS_DATA: StatItem[] = [
  {
    number: '17',
    suffix: '+',
    description: 'YEARS IN BUSINESS AND COUNTING',
  },
  {
    number: '73',
    suffix: '%',
    description: 'OF CLIENTS RETURN FOR LONG-TERM PARTNERSHIPS',
  },
  {
    number: '800',
    suffix: '+',
    description: 'PROFESSIONALS ON BOARD',
  },
  {
    number: '10',
    suffix: '+',
    description: 'YEARS OF LAUNCHING AND BUILDING AI PRODUCTS',
  },
];

export default function WhoWeAre() {
  return (
    <section className="w-full bg-white py-24 lg:py-36 px-6 md:px-12 lg:px-16 flex flex-col items-center">

      {/* --- TOP HEADER CONTENT --- */}
      {/* Reduced bottom margin to bring the layout closer together */}
      <div className="w-full max-w-5xl text-center flex flex-col items-center mb-24 md:mb-32">
        <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-purple-600 uppercase mb-8">
          WHO WE ARE
        </span>

        {/* Scaled down heading text and icon sizes just a touch */}
        <h2 className="text-[34px] md:text-[44px] lg:text-[52px] font-bold text-gray-900 tracking-tight leading-[1.22] text-balance w-full">
          We're an AI–first engineering partner helping organizations{' '}
          <span className="inline-flex items-baseline text-purple-600 gap-2 font-bold">
            design
            <svg className="w-4 h-4 md:w-5 md:h-5 self-center fill-current" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" className="opacity-20" />
              <rect x="8" y="8" width="8" height="8" rx="1" />
            </svg>
          </span>{', '}
          <span className="inline-flex items-baseline text-purple-600 gap-2 font-bold">
            build
            <svg className="w-4 h-4 md:w-5 md:h-5 self-center fill-current" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
          </span>{', and '}
          <span className="inline-flex items-baseline text-purple-600 gap-2 font-bold">
            scale
            <svg className="w-4 h-4 md:w-5 md:h-5 self-center fill-current" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" className="opacity-20 fill-current stroke-none" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16l8-8m0 0H10m0 0v6" />
            </svg>
          </span>{' '}
          intelligent systems that deliver lasting business value.
        </h2>
      </div>

      {/* --- BOTTOM STATS GRID --- */}
      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-0 gap-x-12 md:gap-x-16 lg:gap-x-20">
        {STATS_DATA.map((stat, index) => (
          <div
            key={index}
            className={`flex flex-col pl-0 sm:pl-6 lg:pl-8 h-full justify-between
              ${index !== 0 ? 'sm:border-l border-gray-100' : ''}
              ${index === 2 ? 'border-l-0 sm:border-l' : ''}
            `}
          >
            {/* Stat Number - Scaled down from 80px/90px to 70px/80px */}
            <div className="text-[70px] md:text-[80px] font-bold text-gray-950 tracking-tighter flex items-baseline mb-6 select-none leading-none">
              {stat.number}
              <span className="text-purple-600 font-semibold text-4xl md:text-5xl ml-1.5">{stat.suffix}</span>
            </div>

            {/* Description - Reduced font size slightly to 11px */}
            <p className="text-[11px] font-sans font-semibold tracking-[0.15em] text-gray-400 uppercase leading-relaxed max-w-[240px]">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}