"use client";

import React, { useRef, useEffect } from 'react';

interface InsightCard {
  id: number;
  title: string;
  type: 'WHITE PAPER' | 'WEBINAR' | 'ARTICLE' | 'CASE STUDY' | 'EBOOK';
  imageUrl: string;
  imageAlt: string;
}

const insightsData: InsightCard[] = [
  {
    id: 1,
    title: 'An Executive Guide to Cloud Cost Optimization for Businesses',
    type: 'WHITE PAPER',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Cloud Cost Optimization Guide Cover'
  },
  {
    id: 2,
    title: 'How Agentic AI is Changing Business Workflows',
    type: 'WEBINAR',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Agentic AI Webinar Presenters'
  },
  {
    id: 3,
    title: 'The Ultimate Guide to Boost Application Performance',
    type: 'ARTICLE',
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Team collaborating over laptop'
  },
  {
    id: 4,
    title: 'C-Suite Guide to AI for Businesses in 2026',
    type: 'WHITE PAPER',
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'AI for Business Guide Cover'
  },
  {
    id: 5,
    title: 'Digital Transformation Success Stories from Fortune 500 Companies',
    type: 'CASE STUDY',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Digital Transformation Case Study'
  },
  {
    id: 6,
    title: 'The Complete Handbook to Cybersecurity for Remote Teams',
    type: 'EBOOK',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Cybersecurity eBook Cover'
  },
  {
    id: 7,
    title: 'Building Scalable Microservices Architecture: Best Practices',
    type: 'ARTICLE',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Microservices Architecture Diagram'
  },
  {
    id: 8,
    title: 'Live Demo: Automating Enterprise Workflows with Low-Code Platforms',
    type: 'WEBINAR',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Low-Code Webinar Presenters'
  }
];

export default function InsightsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 400, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollTimeout: ReturnType<typeof setTimeout>;
    
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (container) {
        // Add momentum-based smooth scrolling
        const scrollAmount = e.deltaY * 1.5;
        container.scrollBy({
          left: scrollAmount,
          behavior: "smooth"
        });
        
        // Clear any existing timeout
        clearTimeout(scrollTimeout);
        
        // Add extra momentum after scroll
        scrollTimeout = setTimeout(() => {
          if (container) {
            container.scrollBy({
              left: scrollAmount * 0.3,
              behavior: "smooth"
            });
          }
        }, 50);
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      clearTimeout(scrollTimeout);
    };
  }, []);
  
  const getBadgeStyles = (type: InsightCard['type']) => {
    switch (type) {
      case 'WHITE PAPER':
        return 'bg-violet-100 text-violet-700';
      case 'WEBINAR':
        return 'bg-red-100 text-red-600';
      case 'ARTICLE':
        return 'bg-purple-100 text-purple-700';
      case 'CASE STUDY':
        return 'bg-emerald-100 text-emerald-700';
      case 'EBOOK':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="w-full bg-white px-6 py-24 md:px-12 lg:px-24 font-sans text-gray-900 overflow-hidden">
      <style jsx>{`
        .insights-scroll::-webkit-scrollbar {
          display: none;
        }
        .insights-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
        }
      `}</style>

      <div className="max-w-[1800px] mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-16 gap-6">
          <h2 className="text-[44px] md:text-[56px] font-bold tracking-tight text-gray-900">
            Latest insights & resources
          </h2>
          
          {/* Navigation Controls */}
          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <button className="px-6 py-3 text-[15px] font-semibold border border-gray-200 rounded-md text-gray-600 hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200">
              All insights
            </button>
            <button 
              onClick={() => scroll(-1)}
              className="p-3 border border-gray-200 rounded-md text-gray-400 hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200" 
              aria-label="Previous slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <button 
              onClick={() => scroll(1)}
              className="p-3 border border-gray-200 rounded-md text-gray-400 hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200" 
              aria-label="Next slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div 
          ref={scrollRef}
          className="insights-scroll flex overflow-x-auto gap-8 pb-6"
        >
          {insightsData.map((card) => (
            <div key={card.id} className="group flex flex-col cursor-pointer flex-shrink-0 snap-start" style={{ width: "380px" }}>
              
              {/* Image Container */}
              <div className="w-full aspect-[16/10] rounded-lg overflow-hidden mb-7 bg-gray-100 relative shadow-md group-hover:shadow-lg transition-shadow duration-300">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={card.imageUrl} 
                  alt={card.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Subtle gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Pill Badge */}
              <div className="mb-4">
                <span className={`inline-block text-[12px] font-bold tracking-wider px-3.5 py-1.5 rounded-sm uppercase ${getBadgeStyles(card.type)}`}>
                  {card.type}
                </span>
              </div>

              {/* Title Text */}
              <h3 className="text-[21px] font-semibold leading-[1.35] text-gray-900 group-hover:text-purple-700 transition-colors duration-200">
                {card.title}
              </h3>
              
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <p className="mt-6 text-[13px] text-gray-400 font-medium flex items-center gap-2 select-none">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          Scroll to explore more insights
        </p>

      </div>
    </section>
  );
}