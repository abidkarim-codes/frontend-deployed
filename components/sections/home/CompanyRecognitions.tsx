"use client";

export default function Recognitions() {
  const topRow = [
    {
      title: "AMERICA'S FASTEST GROWING COMPANY",
      logo: (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Inc._5000.png/320px-Inc._5000.png"
          alt="Inc. 5000"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-32 h-32 rounded-full border-2 border-gray-300 flex-col items-center justify-center bg-white shadow-sm">
          <span className="font-black text-[22px] text-gray-900">Inc.</span>
          <span className="font-black text-[28px] text-blue-600 leading-none">5000</span>
        </div>
      ),
    },
    {
      title: "TOP 100 INSPIRING WORKPLACES 2025",
      logo: (
        <img
          src="https://www.inspiringworkplaces.org/wp-content/uploads/2023/05/IW-Top100-Global-2023-Winner-Badge.png"
          alt="Top 100 Inspiring Workplaces"
          className="h-36 w-auto object-contain" // Scaled up from h-28
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-24 h-32 bg-gradient-to-b from-orange-400 to-orange-600 rounded-t-md flex-col items-center justify-center pt-3 shadow-md relative">
          <span className="text-[11px] font-bold text-white uppercase tracking-wider">TOP</span>
          <span className="text-[38px] font-black text-white leading-none">100</span>
          <span className="text-[9px] font-bold text-orange-100 mt-1 uppercase tracking-widest">Inspiring</span>
          <span className="text-[9px] font-bold text-orange-100 uppercase tracking-widest">Workplaces</span>
          <div className="absolute -bottom-2 w-0 h-0 border-l-[48px] border-l-transparent border-r-[48px] border-r-transparent border-t-[12px] border-t-orange-600"></div>
        </div>
      ),
    },
    {
      title: "FORBES COACHES COUNCIL",
      logo: (
        <img
          src="https://forbescoachescouncil.com/wp-content/uploads/sites/10/2017/01/FCC_BadgeSeal_OfficialMember.png"
          alt="Forbes Coaches Council"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-32 h-32 rounded-full border-[1.5px] border-slate-700 flex-col items-center justify-center text-center p-3">
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide leading-tight">Official Member</span>
          <span className="font-serif italic font-bold text-2xl text-slate-900 my-0.5">Forbes</span>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide leading-tight">Coaches Council</span>
        </div>
      ),
    },
    {
      title: "FINANCIAL TIMES",
      logo: (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Financial_Times_corporate_logo_%28201...%29.svg/320px-Financial_Times_corporate_logo_%28201...%29.svg.png"
          alt="Financial Times"
          className="h-26 w-auto object-contain" // Scaled up from h-20
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-32 h-24 bg-[#F2DFCE] items-center justify-center shadow-sm">
          <span className="font-serif font-black text-6xl text-gray-900 tracking-tighter">FT</span>
        </div>
      ),
    },
    {
      title: "MOGUL PEOPLE LEADER",
      logo: (
        <img
          src="https://onmogul.com/system/assets/thumbnails/000/030/827/medium/2022_Top100PeoplLeader.png"
          alt="Mogul People Leader"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-32 h-32 bg-yellow-400 flex-col items-center justify-center rounded-sm relative overflow-hidden border-2 border-yellow-500 shadow-sm">
          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-widest">TOP</span>
          <span className="text-gray-900 font-black text-4xl leading-none">100</span>
          <span className="text-[9px] font-bold text-gray-700 uppercase tracking-wide mt-1">People Leader</span>
          <span className="text-[10px] font-black text-gray-900 mt-1 tracking-wider">Mogul</span>
        </div>
      ),
    },
  ];

  const bottomRow = [
    {
      title: "ISO 27001 CERTIFIED",
      logo: (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/ISO_27001_Logo.svg/320px-ISO_27001_Logo.svg.png"
          alt="ISO 27001"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-32 h-32 rounded-full border-2 border-blue-600 flex-col items-center justify-center text-center p-3">
          <span className="text-[9px] font-semibold text-blue-600 leading-tight uppercase tracking-tight">Information Security</span>
          <span className="font-black text-2xl text-blue-700 my-0.5 leading-none">ISO</span>
          <span className="font-bold text-base text-blue-800">27001</span>
          <span className="text-[9px] font-semibold text-blue-600 mt-0.5 uppercase">Certified</span>
        </div>
      ),
    },
    {
      title: "ISO 20000 CERTIFIED",
      logo: (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/ISO_20000_Logo.svg/320px-ISO_20000_Logo.svg.png"
          alt="ISO 20000"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden flex-col items-center justify-center">
          <div className="w-32 h-32 rounded-full border-2 border-blue-600 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute w-full h-full border border-blue-300 rounded-full scale-y-[0.4]"></div>
            <div className="absolute w-full h-full border border-blue-300 rounded-full scale-x-[0.4]"></div>
            <span className="font-black text-3xl text-blue-700 z-10 leading-none">ISO</span>
            <span className="font-bold text-base text-blue-800 z-10">20000</span>
          </div>
        </div>
      ),
    },
    {
      title: "ISO 9001 CERTIFIED",
      logo: (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/ISO_9001_Logo.svg/320px-ISO_9001_Logo.svg.png"
          alt="ISO 9001"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden flex-col items-center justify-center">
          <div className="w-32 h-32 rounded-full border-2 border-blue-600 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute w-full h-full border border-blue-300 rounded-full scale-y-[0.4]"></div>
            <div className="absolute w-full h-full border border-blue-300 rounded-full scale-x-[0.4]"></div>
            <span className="font-black text-3xl text-blue-700 z-10 leading-none">ISO</span>
            <span className="font-bold text-base text-blue-800 z-10">9001</span>
          </div>
        </div>
      ),
    },
    {
      title: "CMMI DEV 3 CERTIFIED",
      logo: (
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/CMMI_Logo.svg/320px-CMMI_Logo.svg.png"
          alt="CMMI Dev 3"
          className="h-32 w-auto object-contain" // Scaled up from h-24
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const fb = t.nextElementSibling as HTMLElement;
            if (fb) fb.style.display = "flex";
          }}
        />
      ),
      fallback: (
        <div className="hidden w-32 h-32 flex-col items-center justify-center">
          <div className="w-32 h-32 rounded-full border-2 border-blue-600 relative flex items-center justify-center overflow-hidden">
            <div className="absolute w-full h-full border border-blue-300 rounded-full scale-y-[0.4]"></div>
            <div className="absolute w-full h-full border border-blue-300 rounded-full scale-x-[0.4]"></div>
            <div className="absolute w-[140%] h-[140%] border border-blue-400 rounded-full rotate-45"></div>
            <div className="absolute w-[140%] h-[140%] border border-blue-400 rounded-full -rotate-45"></div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-white py-32 md:py-40">
      {/* Increased padding & width constraints */}
      <div className="max-w-[1500px] mx-auto px-8 md:px-12">

        {/* Section Heading - Enlarged via text scaling classes */}
        <h2 className="font-syne font-extrabold text-black text-4xl md:text-5xl lg:text-[60px] leading-tight tracking-tight text-center mb-24 max-w-4xl mx-auto">
          We've been recognized by<br />the best, year after year
        </h2>

        {/* Grid Container */}
        <div className="w-full flex flex-col border-y border-gray-200">

          {/* Top Row — 5 columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 border-b border-gray-200">
            {topRow.map((item, idx) => (
              // Increased padding inside item cells (p-8 -> p-12)
              <div
                key={idx}
                className="group flex flex-col items-center justify-between p-10 lg:p-12 text-center hover:bg-slate-50/50 transition-colors cursor-default"
              >
                {/* Scaled label up to text-xs / text-sm */}
                <h3 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.16em] mb-10 leading-relaxed">
                  {item.title}
                </h3>
                {/* Expanded height threshold wrapper framework from h-28 to h-36 */}
                <div className="flex items-center justify-center h-36">
                  {item.logo}
                  {item.fallback}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row — 4 columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {bottomRow.map((item, idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center justify-between p-10 lg:p-12 text-center hover:bg-slate-50/50 transition-colors cursor-default"
              >
                <h3 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.16em] mb-10 leading-relaxed">
                  {item.title}
                </h3>
                <div className="flex items-center justify-center h-36">
                  {item.logo}
                  {item.fallback}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}