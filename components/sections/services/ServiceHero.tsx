import React from 'react';
import { ServiceHero as ServiceHeroType } from '../../../data/services/service-hero';

interface ServiceHeroProps {
  service: ServiceHeroType;
}

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    // Subtle min-height adjustment (680px/760px -> 700px/800px)
    <section className="relative w-full min-h-[700px] md:min-h-[800px] flex flex-col justify-between pt-32 pb-16 px-6 md:pt-36 md:pb-24 md:px-12 lg:pt-40 lg:pb-28 lg:px-16 overflow-hidden bg-purple-800 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-700 via-purple-800 to-purple-950">

      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none blur-3xl transform translate-x-1/4" />

      {/* Dot grid accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-10 -right-10 w-[400px] h-[400px] opacity-[0.13]"
          style={{
            background: "linear-gradient(135deg, #A78BFA 0%, transparent 60%)",
            clipPath: "polygon(50% 0%, 100% 0%, 100% 50%)",
          }}
        />
        <div
          className="absolute top-14 right-20 w-[220px] h-[220px] opacity-[0.08]"
          style={{
            background: "linear-gradient(180deg, #A78BFA 0%, transparent 70%)",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 70%)",
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mt-4">
        {/* Category label — Slightly bumped text tracking */}
        <span className="inline-block text-xs md:text-sm font-bold tracking-[0.22em] text-white/50 uppercase mb-4">
          {service.service_name}
        </span>

        {/* Headline — Balanced clamp adjustment (Max shifted from 72px up to 78px) */}
        <h1 className="font-syne font-extrabold text-white leading-[1.05] tracking-tight mb-6 max-w-4xl text-[clamp(34px,5.8vw,78px)]">
          {service.title_quote}
        </h1>

        {/* Body — Adjusted standard scale from 18px to 19px */}
        <p className="text-white/80 font-light leading-relaxed max-w-3xl mb-8 text-[clamp(14.5px,1.65vw,18px)] md:text-[19px]">
          {service.description}
        </p>

        {/* CTA Button — Comfortably padded */}
        <button className="inline-flex items-center gap-3 px-9 py-4 rounded-md border border-white/60 text-white text-base font-semibold bg-transparent hover:bg-white/10 hover:border-white transition-all duration-200">
          {service.button.text}
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Client Section */}
      <div className="relative z-10 mt-20 md:mt-24 w-full">
        <h2 className="text-[11px] sm:text-xs tracking-[0.12em] text-white/50 uppercase font-medium mb-5">
          <span className="text-[16px] sm:text-[20px] font-semibold">{service.client_tag}</span>
        </h2>

        <div className="flex flex-wrap items-center gap-x-12 gap-y-6 opacity-90 text-white/95">
          {service.clients.map((client) => (
            <ClientLogo key={client} name={client} />
          ))}
        </div>
      </div>

    </section>
  );
}

function ClientLogo({ name }: { name: string }) {
  // Moderate scaling adjustments applied below
  switch (name) {
    case 'GreenGro Biologicals':
      return (
        <div className="flex flex-col items-start leading-none">
          <span className="text-xl font-bold tracking-tight">GreenGro</span>
          <span className="text-[10px] tracking-wider text-white/50 font-light -mt-0.5">Biologicals</span>
        </div>
      );

    case 'VISION INVEST':
      return (
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end leading-none">
            <span className="text-sm font-semibold tracking-[0.15em]">VISION</span>
            <span className="text-[9px] tracking-[0.2em] text-white/50">INVEST</span>
          </div>
          <svg className="w-5 h-5 fill-current text-white/80" viewBox="0 0 24 24">
            <path d="M12 2L2 22h20L12 2zm0 4.5L18.5 19h-13L12 6.5z" />
          </svg>
        </div>
      );

    case 'CCOF':
      return (
        <div className="flex items-center gap-1.5 border border-white/20 px-2 py-0.5 rounded-sm">
          <div className="w-3.5 h-3.5 rounded-full border border-current flex items-center justify-center text-[8px]">☀️</div>
          <span className="text-base font-black tracking-wider">CCOF</span>
        </div>
      );

    case 'canvs':
      return (
        <div className="flex items-center gap-1 font-sans">
          <span className="text-sm font-light text-white/60">✖</span>
          <span className="text-xl font-extrabold tracking-tight lowercase">canvs</span>
        </div>
      );

    case 'NAW (National Association of Wholesaler-Distributors)':
      return (
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter italic">NAW</span>
          <div className="text-[8px] leading-tight max-w-[90px] text-white/50 uppercase border-l border-white/30 pl-2">
            National Association of Wholesaler-Distributors
          </div>
        </div>
      );

    case 'SLAVA BLAZER PHOTOGRAPHY':
      return (
        <div className="flex items-center gap-2">
          <div className="border border-white/40 px-1 py-0.5 font-serif text-xs font-bold tracking-tighter">
            SB
          </div>
          <div className="flex flex-col leading-none text-[9px] uppercase tracking-widest text-white/70">
            <span>Slava</span>
            <span>Blazer</span>
            <span className="text-[6.5px] text-white/40">Photography</span>
          </div>
        </div>
      );

    default:
      return (
        <span className="text-base font-semibold tracking-wide uppercase text-white/80">
          {name}
        </span>
      );
  }
}