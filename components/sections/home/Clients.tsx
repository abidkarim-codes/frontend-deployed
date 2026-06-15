"use client";

export default function Clients() {
  // Using styled typography to mimic the actual logos since we don't have SVG assets
  const clients = [
    {
      id: "abb",
      content: <span className="font-black tracking-widest text-2xl md:text-3xl text-slate-800">ABB</span>
    },
    {
      id: "knowles",
      content: <span className="font-light tracking-wider text-xl md:text-2xl text-slate-800">Knowles</span>
    },
    {
      id: "swatfame",
      content: (
        <div className="flex flex-col items-center">
          <span className="font-bold text-lg md:text-xl text-slate-800 tracking-wide">SWATFAME</span>
          <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 mt-0.5">Truth in Fashion</span>
        </div>
      )
    },
    {
      id: "alliance",
      content: (
        <div className="flex flex-col items-center leading-tight">
          <span className="text-[10px] md:text-[12px] font-bold text-slate-500 uppercase tracking-wide mb-0.5">Manufacturers</span>
          <span className="font-black text-lg md:text-xl text-slate-800 tracking-widest">ALLIANCE</span>
        </div>
      )
    },
    {
      id: "ft",
      content: (
        <div className="flex items-center gap-2">
          <span className="font-black text-2xl md:text-3xl text-slate-800">FT</span>
          <span className="text-[10px] md:text-[12px] font-serif font-bold leading-none text-slate-600">FINANCIAL<br />TIMES</span>
        </div>
      )
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-slate-50 border-t border-slate-100">
      <div className="max-w-[1800px] mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-syne font-extrabold text-black text-[clamp(28px,4vw,42px)] leading-[1.1] mb-4">
              Trusted by industry leaders.
            </h2>
            <p className="text-slate-600 text-[clamp(16px,1.5vw,18px)] font-light leading-relaxed">
              We partner with forward-thinking enterprises, manufacturers, and global brands to engineer solutions that scale.
            </p>
          </div>
          
          <div className="shrink-0 pb-1">
            <a 
              href="/clients" 
              className="group inline-flex items-center gap-2 text-[13px] font-bold text-purple-700 hover:text-purple-900 transition-colors uppercase tracking-wide"
            >
              View our case studies
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-t border-l border-slate-200/80">
          {clients.map((client) => (
            <div 
              key={client.id} 
              className="group flex items-center justify-center h-32 md:h-40 border-b border-r border-slate-200/80 bg-white hover:bg-slate-50/50 transition-colors duration-300 cursor-pointer"
            >
              {/* Filter and opacity transitions create a nice focus effect on hover */}
              <div className="opacity-50 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-400 ease-out grayscale group-hover:grayscale-0">
                {client.content}
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}