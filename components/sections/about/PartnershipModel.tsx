import React from 'react';
import Link from 'next/link';

interface ModelItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const MODELS_DATA: ModelItem[] = [
  {
    title: 'Dedicated teams',
    description: 'Access a team of specialists who work as an extension of your organization with ongoing responsibility for defined workflows.',
    icon: (
      <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Project-based delivery',
    description: 'Support for well-defined projects with a clear scope, timeline, and outcomes.',
    icon: (
      <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 4.055A9.003 9.003 0 0120.945 12H18" />
      </svg>
    ),
  },
  {
    title: 'Hybrid delivery model',
    description: 'A shared operational model where responsibilities are divided between your internal team and our specialists. Routine tasks and process execution are handled by us, while your team focuses on strategy, decision-making, and oversight.',
    icon: (
      <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    title: 'Offshore development center',
    description: 'Flexible operational support that can be scaled up whenever workloads increase. Our team steps in to handle time-sensitive tasks or short-term requirements, allowing you to maintain continuity and performance without long-term commitments.',
    icon: (
      <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0V11m0 5H9m11-4h-2m2 4h-2M7 7h3m4 0h3M7 11h3m4 0h3M7 15h3m4 0h3" />
      </svg>
    ),
  },
];

export default function PartnershipModels() {
  return (
    <section className="w-full bg-white py-24 border-t border-gray-100">
      <div className="w-full">
        
        {/* --- HEADER SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-start pb-16">
          {/* Main Title - aligned to left wall */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-bold text-gray-950 tracking-tight leading-[1.1] text-balance pl-6 md:pl-12 lg:pl-8">
              We work as a long–term partner, built for trust and momentum
            </h2>
          </div>
          
          {/* Context Copy & CTA */}
          <div className="flex flex-col items-start gap-6 lg:pt-2 pl-6 md:pl-12 lg:pl-0 pr-6 md:pr-12 lg:pr-8">
            <p className="text-base leading-relaxed text-gray-600">
              From onboarding and project chartering to phased execution and governance, we prioritise transparency and shared ownership.
            </p>
            <Link 
              href="/how-we-deliver" 
              className="inline-flex items-center gap-2 px-6 py-4 border border-gray-200 rounded-sm text-sm font-semibold text-gray-900 tracking-wide hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700 transition-all duration-200"
            >
              <svg className="w-4 h-4 text-gray-900 transition-colors group-hover:text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Learn how we deliver
            </Link>
          </div>
        </div>

        {/* --- FULL-WIDTH GRID WITH ACCURATE LINES --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-gray-200">
          {MODELS_DATA.map((model, index) => {
            return (
              <div
                key={index}
                className={`p-10 md:p-12 lg:p-14 flex flex-col justify-start min-h-[320px]
                  /* Handle Right vertical borders across screen sizes */
                  ${index % 2 !== 1 ? 'md:border-r border-gray-200' : ''}
                  ${index % 3 !== 2 ? 'lg:border-r lg:border-gray-200 md:border-r-0' : ''}
                  ${index === 1 ? 'md:border-r-0 lg:border-r' : ''}
                  
                  /* Handle Bottom horizontal borders */
                  border-b border-gray-200
                  ${index === 3 ? 'lg:border-b-0' : ''}
                `}
              >
                {/* Micro Icon */}
                <div className="mb-8 w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                  {model.icon}
                </div>

                {/* Subheading */}
                <h3 className="text-lg font-bold text-gray-950 mb-6 tracking-tight">
                  {model.title}
                </h3>

                {/* Narrative block */}
                <p className="text-sm sm:text-base leading-relaxed text-gray-600 font-normal">
                  {model.description}
                </p>
              </div>
            );
          })}
          
          {/* Empty placeholders to preserve grid border layout on widescreen matrices */}
          <div className="hidden lg:block p-10 md:p-12 lg:p-14 border-b border-gray-200 border-r" />
          <div className="hidden lg:block p-10 md:p-12 lg:p-14 border-b border-gray-200" />
        </div>

      </div>
    </section>
  );
}