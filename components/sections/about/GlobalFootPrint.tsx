"use client";

import React, { useRef } from 'react';
import Image from 'next/image';

interface LocationItem {
  id: number;
  country: string;
  isHQ?: boolean;
  description: string;
  image: string;
  flagSvg: React.ReactNode;
}

const LOCATIONS_DATA: LocationItem[] = [
  {
    id: 1,
    country: 'United States',
    isHQ: true,
    description: 'Client partnerships, strategy, and leadership presence',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80&fit=crop',
    flagSvg: (
      <svg className="w-8 h-[22px]" viewBox="0 0 20 12" fill="none">
        <rect width="20" height="12" fill="#B22234" />
        <rect width="20" height="0.9" y="0.9" fill="#fff" />
        <rect width="20" height="0.9" y="2.7" fill="#fff" />
        <rect width="20" height="0.9" y="4.5" fill="#fff" />
        <rect width="20" height="0.9" y="6.3" fill="#fff" />
        <rect width="20" height="0.9" y="8.1" fill="#fff" />
        <rect width="20" height="0.9" y="9.9" fill="#fff" />
        <rect width="10" height="6.5" fill="#3C3B6E" />
      </svg>
    ),
  },
  {
    id: 2,
    country: 'Portugal',
    description: 'European delivery and engineering hub',
    image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80&fit=crop',
    flagSvg: (
      <svg className="w-8 h-[22px]" viewBox="0 0 20 12" fill="none">
        <rect width="8" height="12" fill="#006600" />
        <rect x="8" width="12" height="12" fill="#FF0000" />
        <circle cx="8" cy="6" r="2" fill="#FFFF00" />
      </svg>
    ),
  },
  {
    id: 3,
    country: 'Saudi Arabia',
    description: 'Regional presence supporting Middle East clients',
    image: 'https://images.unsplash.com/photo-1586724236152-409191d9047b?w=800&q=80&fit=crop',
    flagSvg: (
      <svg className="w-8 h-[22px]" viewBox="0 0 20 12" fill="none">
        <rect width="20" height="12" fill="#006C35" />
        <path d="M4 8h12M6 5s3-1 4 0" stroke="#fff" strokeWidth="0.7" />
      </svg>
    ),
  },
];

export default function GlobalFootprint() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.4
        : scrollLeft + clientWidth * 0.4;
      
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto">
        
        {/* --- TOP ROW: HEADER + CONTROLS --- */}
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-gray-950 tracking-tight leading-[1.15] max-w-xl">
            A global footprint,<br />built with purpose
          </h2>
          
          {/* Slider Arrow Controls */}
          <div className="flex items-center gap-2 select-none">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 border border-gray-200 rounded-sm flex items-center justify-center text-gray-500 hover:border-purple-600 hover:text-purple-600 transition-colors duration-200"
              aria-label="Scroll left"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 border border-gray-200 rounded-sm flex items-center justify-center text-gray-500 hover:border-purple-600 hover:text-purple-600 transition-colors duration-200"
              aria-label="Scroll right"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* --- BOTTOM ROW: CAROUSEL TRACK --- */}
        <div 
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none pb-4"
          style={{ scrollbarWidth: 'none' }}
        >
          {LOCATIONS_DATA.map((location) => (
            <div 
              key={location.id} 
              className="flex-shrink-0 w-[85vw] sm:w-[48vw] lg:w-[31.5vw] snap-start flex flex-col group"
            >
              {/* Image Frame Wrapper */}
              <div className="relative aspect-[4/3] w-full mb-5 overflow-hidden bg-gray-50 rounded-xs">
                <Image
                  src={location.image}
                  alt={`Our team location in ${location.country}`}
                  fill
                  sizes="(max-w-7xl) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  unoptimized
                />
                
                {/* Floating Flag Patch */}
                <div className="absolute top-0 left-0 bg-white px-3 py-2.5 shadow-xs flex items-center justify-center">
                  {location.flagSvg}
                </div>
              </div>

              {/* Location Label Meta */}
              <div className="flex items-center mb-2.5">
                <h3 className="text-lg font-bold text-gray-950 tracking-tight">
                  {location.country}
                </h3>
                {location.isHQ && (
                  <span className="ml-3 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider bg-blue-100 text-blue-500 uppercase">
                    HQ
                  </span>
                )}
              </div>

              {/* Context Summary */}
              <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed max-w-[90%]">
                {location.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}