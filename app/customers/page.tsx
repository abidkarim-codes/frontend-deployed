"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

// Mock Data for Customer Stories
interface CustomerStory {
  id: string;
  title: string;
  category: string;
  companyName: string;
  logoText: string;
  imageUrl: string;
}

const customerStories: CustomerStory[] = [
  {
    id: '1',
    title: '23% increase in sales team productivity with a customized CSR system',
    category: 'MANUFACTURING',
    companyName: 'knowles',
    logoText: 'ㄑknowles',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'Developed a fully integrated enterprise mobility solution for top IP litigation firm',
    category: 'LEGAL SERVICES',
    companyName: 'Sterne Kessler',
    logoText: '💡 Sterne Kessler',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    title: 'Automated supply chain optimization reducing costs by 35% annually',
    category: 'LOGISTICS',
    companyName: 'ABB',
    logoText: 'ABB',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    title: 'Real-time analytics platform for media insights and trend detection',
    category: 'MEDIA',
    companyName: 'Marlee',
    logoText: 'M marlee',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    title: 'Cloud-based security infrastructure protecting 50M+ users globally',
    category: 'TECHNOLOGY',
    companyName: 'Cireson',
    logoText: '◌ cireson',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    title: 'Digital transformation platform increasing operational efficiency by 42%',
    category: 'FINANCE',
    companyName: 'Groupon',
    logoText: 'GROUPON',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '7',
    title: 'Customer experience platform delivering personalized engagement at scale',
    category: 'RETAIL',
    companyName: 'Signal',
    logoText: '► Signal',
    imageUrl: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '8',
    title: 'AI-powered fraud detection system protecting financial transactions',
    category: 'FINTECH',
    companyName: 'Canvus',
    logoText: '⁛ canvus',
    imageUrl: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80',
  },
];

// Mock Logos for the header strip
const logos = [
  { name: 'ABB', className: 'font-black tracking-tighter text-4xl' },
  { name: '⁛ canvus', className: 'font-bold text-3xl lowercase' },
  { name: '💡 Sterne Kessler', className: 'font-semibold text-2xl tracking-tight' },
  { name: '◌ centraleyes', className: 'font-medium text-2xl tracking-normal' },
  { name: 'GROUPON', className: 'font-extrabold tracking-tight text-3xl' },
  { name: 'M marlee', className: 'font-bold italic text-2xl' },
  { name: 'ㄑknowles', className: 'font-semibold text-2xl tracking-tight' },
];

function FilterDropdown({ label, options }: { label: string, options: string[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-6 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[14px] font-medium py-3 px-5 rounded-lg transition-colors duration-200"
      >
        <span>{selected || label}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 stroke-[2.5] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-lg shadow-xl z-50 py-2">
          <button 
            onClick={() => { setSelected(null); setIsOpen(false); }}
            className={`w-full text-left px-4 py-2.5 text-sm hover:bg-purple-50 transition-colors ${!selected ? 'font-semibold text-[#7C3AED]' : 'text-gray-700'}`}
          >
            All {label}
          </button>
          {options.map((option) => (
            <button
              key={option}
              onClick={() => { setSelected(option); setIsOpen(false); }}
              className={`w-full text-left px-4 py-2.5 text-sm hover:bg-purple-50 transition-colors ${selected === option ? 'font-semibold text-[#7C3AED]' : 'text-gray-700'}`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CustomerPage() {
  return (
    <div className="min-h-screen bg-white text-[#0f0a1e] font-sans selection:bg-purple-600 selection:text-white">
      
      {/* --- HERO / HEADER SECTION --- */}
      <section className="relative overflow-hidden pt-36 pb-16">
        {/* Purple Horseshoe Gradient Background */}
        <div className="absolute top-0 right-0 w-full h-[600px] max-w-[900px] pointer-events-none overflow-hidden z-0">
          <svg 
            className="absolute -top-32 -right-32 w-full h-full opacity-70 blur-[80px]" 
            viewBox="0 0 800 800" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path 
              d="M 900 -100 C 200 -100, -100 700, 900 800" 
              stroke="url(#purple_horseshoe_grad)" 
              strokeWidth="250" 
              strokeLinecap="round" 
            />
            <defs>
              <linearGradient id="purple_horseshoe_grad" x1="900" y1="-100" x2="0" y2="800" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#7c3aed" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#4c1d95" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 px-2 sm:px-4 lg:px-6 w-full">
          <span className="text-[12px] font-bold tracking-[0.18em] text-[#7C3AED] uppercase block mb-6">
            OUR CUSTOMERS
          </span>
          <h1 className="text-[36px] sm:text-[46px] lg:text-[56px] font-extrabold tracking-tight text-[#0f0a1e] leading-[1.1] max-w-4xl mb-16">
            Results we've delivered<br />across industries
          </h1>

          <div className="relative overflow-hidden border-b border-gray-200 pb-14">
            <div className="flex items-center gap-x-20 gap-y-8 animate-scroll opacity-70 whitespace-nowrap">
            {logos.map((logo, idx) => (
              <div 
                key={idx} 
                className={`${logo.className} text-gray-800 hover:text-[#7C3AED] transition-colors cursor-default select-none shrink-0`}
              >
                {logo.name}
              </div>
            ))}
            {logos.map((logo, idx) => (
              <div 
                key={`duplicate-${idx}`} 
                className={`${logo.className} text-gray-800 hover:text-[#7C3AED] transition-colors cursor-default select-none shrink-0`}
              >
                {logo.name}
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="w-full px-2 sm:px-4 lg:px-6">
          
          <div className="flex flex-wrap items-center gap-4 mb-16 relative z-30">
            <FilterDropdown 
              label="Industry" 
              options={["Technology", "Finance", "Healthcare", "Manufacturing", "Retail", "Logistics", "Media", "Legal Services", "Fintech"]} 
            />
            <FilterDropdown 
              label="Services" 
              options={["AI Agents", "GenAI Consulting", "Data Science", "Cloud Infrastructure", "Custom Software", "Cybersecurity"]} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-14 relative z-10">
            {customerStories.map((item) => (
              <article key={item.id} className="group cursor-pointer relative h-[500px] sm:h-[550px] lg:h-[600px] w-full overflow-hidden rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100">
                
                {/* Image Layer */}
                <div className="absolute top-0 left-0 w-full h-[60%] group-hover:h-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] z-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-w-768px) 100vw, 50vw"
                    priority={item.id === '1'}
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Dark overlay for hover state */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1e]/95 via-[#0f0a1e]/60 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                </div>

                {/* Content Layer */}
                <div className="absolute bottom-0 left-0 w-full h-[40%] bg-white group-hover:bg-transparent transition-colors duration-500 z-20 flex flex-col justify-center px-6 sm:px-8 border-t border-gray-100 group-hover:border-transparent">
                  <div className="flex items-center justify-between w-full mb-4">
                    <span className="text-[17px] font-bold text-gray-900 tracking-tight group-hover:text-white transition-colors duration-500 drop-shadow-sm">
                      {item.logoText}
                    </span>
                    
                    <span className="text-[11px] font-bold tracking-wider text-gray-700 border border-gray-200 rounded-full px-3 py-1.5 bg-white group-hover:border-transparent group-hover:text-gray-900 transition-colors duration-500 drop-shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-[20px] sm:text-[24px] lg:text-[26px] font-bold text-[#0f0a1e] leading-[1.3] tracking-tight group-hover:text-white transition-colors duration-500 line-clamp-3 drop-shadow-sm">
                    {item.title}
                  </h3>
                </div>
                
              </article>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}