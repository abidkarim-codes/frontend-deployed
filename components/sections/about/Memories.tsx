"use client";

import React from 'react';
import Image from 'next/image';

interface MemoryImage {
  id: number;
  src: string;
  alt: string;
}

const MEMORY_IMAGES: MemoryImage[] = [
  { 
    id: 1, 
    src: 'https://images.unsplash.com/photo-1542744173-8e0ee26da7bb?auto=format&fit=crop&w=800&q=80', 
    alt: 'Office workspace collaboration and discussion' 
  },
  { 
    id: 2, 
    src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80', 
    alt: 'Team cheering and celebrating enthusiastically' 
  },
  { 
    id: 3, 
    src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80', 
    alt: 'Tech presentation and interactive workshop session' 
  },
  { 
    id: 4, 
    src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80', 
    alt: 'Scenic outdoor stairs leading up to a bright blue sky' 
  },
  { 
    id: 5, 
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', 
    alt: 'Colleagues interacting on the office floor' 
  },
];

export default function Memories() {
  const doubleImages = [...MEMORY_IMAGES, ...MEMORY_IMAGES];

  return (
    <section className="bg-white py-16 overflow-hidden">
      {/* Inline style for the marquee */}
      <style jsx global>{`
        @keyframes customMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-seamless-marquee {
          animation: customMarquee 28s linear infinite;
        }
      `}</style>

      {/* Outer Marquee Container */}
      <div className="relative w-full flex overflow-x-hidden border-y border-gray-100 bg-white">
        
        {/* Slightly wider spacing (gap-5) to accommodate larger frames */}
        <div className="flex w-max gap-5 px-2 animate-seamless-marquee hover:[animation-play-state:paused]">
          {doubleImages.map((image, index) => (
            <div
              key={`${image.id}-${index}`}
              className="relative h-64 w-[380px] md:h-76 md:w-[460px] flex-shrink-0 overflow-hidden bg-gray-100"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-w-7xl) 33vw, 50vw"
                className="object-cover"
                loading={index < 5 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        {/* Soft edge gradients slightly widened for the bigger track size */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
      </div>
    </section>
  );
}