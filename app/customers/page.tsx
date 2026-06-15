import React from 'react';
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

export default function CustomerPage() {
  return (
    <div className="min-h-screen bg-white text-[#0f0a1e] font-sans selection:bg-purple-600 selection:text-white">
      
      {/* --- HERO / HEADER SECTION --- */}
      <section className="relative overflow-hidden px-3 pt-36 pb-16 sm:px-6 lg:px-8">
        {/* Soft Blue Gradient Top-Right Glow */}
        <div 
          className="absolute top-0 right-0 h-[500px] w-[700px] pointer-events-none opacity-40 mix-blend-multiply blur-[120px] transition-all duration-1000"
          style={{
            background: 'radial-gradient(circle at top right, rgba(124, 58, 237, 0.4), rgba(167, 139, 250, 0.2), transparent 70%)'
          }}
        />

        <div className="relative z-10 pl-0 sm:pl-0 lg:pl-0">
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

      <section className="px-3 pb-32 sm:px-6 lg:px-8">
        <div className="w-full">
          
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <button className="flex items-center justify-between gap-6 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[14px] font-medium py-3 px-5 rounded-lg transition-colors duration-200">
              <span>Industry</span>
              <ChevronDown className="w-4 h-4 text-gray-400 stroke-[2.5]" />
            </button>
            <button className="flex items-center justify-between gap-6 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[14px] font-medium py-3 px-5 rounded-lg transition-colors duration-200">
              <span>Services</span>
              <ChevronDown className="w-4 h-4 text-gray-400 stroke-[2.5]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
            {customerStories.map((item) => (
              <article key={item.id} className="group cursor-pointer flex flex-col">
                
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100 rounded-lg shadow-lg mb-6">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-w-768px) 100vw, 50vw"
                    priority={item.id === '1'}
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  />
                </div>

                <div className="flex items-center justify-between w-full mb-4">
                  <span className="text-[16px] font-semibold text-gray-900 tracking-tight">
                    {item.logoText}
                  </span>
                  
                  <span className="text-[12px] font-bold tracking-wider text-gray-600 border border-gray-300 rounded-full px-3.5 py-1.5 bg-white">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-[26px] sm:text-[32px] font-bold text-[#0f0a1e] leading-[1.2] tracking-tight group-hover:text-[#7C3AED] transition-colors duration-200">
                  {item.title}
                </h3>
                
              </article>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}