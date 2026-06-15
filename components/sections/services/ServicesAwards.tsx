import React from 'react';
import Image from 'next/image';

// Using high-quality placeholder image URLs for demonstration.
// In production, replace these with your optimized assets or official SVG CDN links.
const awards = [
  { name: 'America’s Fastest Growing Company', icon: 'https://cdn-icons-png.flaticon.com/128/2991/2991108.png' },
  { name: 'Top 100 Inspiring Workplaces 2025', icon: 'https://cdn-icons-png.flaticon.com/128/3135/3135768.png' },
  { name: 'Forbes Coaches Council', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968672.png' },
  { name: 'Financial Times', icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968984.png' },
  { name: 'Mogul People Leader', icon: 'https://cdn-icons-png.flaticon.com/128/3002/3002638.png' },
  { name: 'ISO 27001 Certified', icon: 'https://cdn-icons-png.flaticon.com/128/2910/2910768.png' },
  { name: 'ISO 20000 Certified', icon: 'https://cdn-icons-png.flaticon.com/128/2910/2910791.png' },
  { name: 'ISO 9001 Certified', icon: 'https://cdn-icons-png.flaticon.com/128/2910/2910793.png' },
  { name: 'CMMI DEV 3 Certified', icon: 'https://cdn-icons-png.flaticon.com/128/2910/2910795.png' },
];

export default function AwardsSection() {
  return (
    <section id='recognitions' className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-16">
          We’ve been recognized by the best, year after year
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-8">
          {awards.map((award, index) => (
            <div key={index} className="flex flex-col items-center space-y-4 group">
              <div className="h-16 w-16 relative transition-transform duration-300 group-hover:scale-105">
                <Image 
                  src={award.icon} 
                  alt={award.name}
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">
                {award.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}