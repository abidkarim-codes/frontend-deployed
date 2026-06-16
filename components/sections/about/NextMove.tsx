import React from 'react';
import Link from 'next/link';

interface MoveCard {
  title: string;
  description: string;
  linkText: string;
  href: string;
}

const CARDS_DATA: MoveCard[] = [
  {
    title: 'What we help organizations build',
    description: 'Explore our capabilities across engineering, AI, and digital systems.',
    linkText: 'View our services',
    href: '/services',
  },
  {
    title: 'How we work',
    description: 'Understand our delivery model, engagement approaches, and governance.',
    linkText: 'See our approach',
    href: '/how-we-work',
  },
  {
    title: 'Our thinking',
    description: 'Insights on AI, engineering, and building systems that last.',
    linkText: 'Read our blog',
    href: '/blog',
  },
];

export default function NextMove() {
  return (
    <section className="relative w-full bg-[#0f0a1e] py-24 px-2 sm:px-4 lg:px-6 overflow-hidden">
      
      {/* --- AMBIENT GLOW ORBS (Top Right) --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-[100px] pointer-events-none z-0 hidden md:block" />
      <div className="absolute top-[-10%] right-[-25%] w-[450px] h-[450px] rounded-full bg-indigo-500/20 blur-[120px] pointer-events-none z-0 hidden md:block" />

      <div className="w-full relative z-10">
        
        {/* --- SECTION TITLE --- */}
        <h2 className="text-5xl md:text-6xl lg:text-[64px] font-bold text-white tracking-tight mb-16">
          What’s your next move?
        </h2>

        {/* --- THREE COLUMN CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARDS_DATA.map((card, index) => (
            <Link
              key={index}
              href={card.href}
              className="group block bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-white/20 p-8 lg:p-10 min-h-[220px] flex flex-col justify-between transition-all duration-300 rounded-xs"
            >
              <div>
                {/* Card Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-6 group-hover:text-purple-200 transition-colors duration-200">
                  {card.title}
                </h3>
                
                {/* Card Description */}
                <p className="text-base sm:text-lg leading-relaxed text-purple-200/70 font-light max-w-[95%]">
                  {card.description}
                </p>
              </div>

              {/* Action Link Text with Animated Arrow */}
              <div className="inline-flex items-center gap-1.5 text-base sm:text-[17px] font-semibold text-white tracking-wide mt-12">
                <span>{card.linkText}</span>
                <span className="transform transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}