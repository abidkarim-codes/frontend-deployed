import React from 'react';

// Custom SVG components for precise logo replication
const MicrosoftIcon = () => (
  <svg width="34" height="34" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3.5">
    <path d="M0 0H11V11H0V0Z" fill="#F25022"/>
    <path d="M12 0H23V11H12V0Z" fill="#7FBA00"/>
    <path d="M0 12H11V23H0V12Z" fill="#00A4EF"/>
    <path d="M12 12H23V23H12V12Z" fill="#FFB900"/>
  </svg>
);

const GoogleCloudIcon = () => (
  <svg width="38" height="34" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3">
    <path d="M19.5 9.5H25.5V13.5H19.5V9.5Z" fill="#4285F4"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.2 0L21.7 4.9L18.7 10.1L13.2 6.9L7.7 10.1L4.7 4.9L13.2 0Z" fill="#EA4335"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M4.7 4.9L7.7 10.1L2.2 13.3L0.5 10.3C-0.4 8.7 0.1 6.6 1.7 5.7L4.7 4.9Z" fill="#FBBC05"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.2 6.9V13.3H2.2L7.7 10.1L13.2 6.9Z" fill="#34A853"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.2 13.3V23H1.7C0.1 23 -0.5 21 0.4 19.5L2.2 16.4L13.2 13.3Z" fill="#4285F4"/>
  </svg>
);

export default function PartnersSection() {
  return (
    <section className="relative w-full min-h-[620px] flex flex-col items-center justify-center bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900 px-6 py-28 overflow-hidden font-sans text-white select-none border-y border-purple-900/50">
      
      {/* Abstract Glowing Background Accents */}
      <div className="absolute top-[-20%] right-[-10%] w-[850px] h-[850px] bg-violet-400/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-500/[0.2] rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Heading */}
        <h2 className="text-[46px] sm:text-[56px] md:text-[64px] font-bold tracking-tight text-center max-w-4xl leading-[1.12] mb-24">
          Our partnerships with <br /> industry leaders
        </h2>

        {/* Partners Grid - 4 columns on desktop, 2x2 grid on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 w-full items-center justify-items-center gap-8 md:gap-0">
          
          {/* Microsoft */}
          <div className="flex items-center justify-center w-full md:border-r md:border-white/10 py-4 md:py-4 border-b border-white/10 md:border-b-0 pb-6 md:pb-4">
            <div className="flex items-center text-left">
              <MicrosoftIcon />
              <div>
                <div className="text-[22px] md:text-[26px] font-semibold tracking-wide leading-tight text-white">Microsoft</div>
                <div className="text-[13px] md:text-[15px] font-medium text-white/80 tracking-wide mt-1">Solutions Partner</div>
              </div>
            </div>
          </div>

          {/* Google Cloud */}
          <div className="flex items-center justify-center w-full md:border-r md:border-white/10 py-4 md:py-4 border-b border-white/10 md:border-b-0 pb-6 md:pb-4">
            <div className="flex items-center text-left">
              <GoogleCloudIcon />
              <div>
                <div className="text-[18px] md:text-[21px] font-medium tracking-normal leading-tight text-white/90">Google Cloud</div>
                <div className="text-[24px] md:text-[28px] font-bold tracking-wide leading-none text-white">Partner</div>
              </div>
            </div>
          </div>

          {/* Salesforce */}
          <div className="flex items-center justify-center w-full md:border-r md:border-white/10 py-4 md:py-4 pt-6 md:pt-4">
            <div className="flex items-center justify-center space-x-3">
              {/* Salesforce Cloud Logo */}
              <svg width="54" height="38" viewBox="0 0 46 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-[62px] md:h-[44px]">
                <path d="M36.5 13C36.2 7.5 31.2 3 25.5 3C22.8 3 20.2 4.1 18.3 6C16.3 3.5 13.1 2 9.5 2C4.3 2 0 6.3 0 11.5C0 12.3 0.1 13.1 0.3 13.8C0.1 14.5 0 15.2 0 16C0 21.5 4.5 26 10 26C11.2 26 12.3 25.8 13.4 25.4C15.6 28.2 19.1 30 23 30C28 30 32.3 26.8 33.6 22.3C34.5 22.7 35.5 23 36.5 23C41.7 23 46 18.7 46 13.5C46 8.3 41.7 13 36.5 13Z" fill="#A78BFA"/>
                <path d="M9.2 17.2c-.3-.5-.4-1.1-.4-1.8 0-.9.3-1.6.8-2.1.5-.5 1.2-.7 2-.7.7 0 1.3.2 1.8.5l-.5 1.1c-.4-.3-.8-.4-1.2-.4-.4 0-.7.1-.9.4-.2.3-.3.7-.3 1.2 0 .5.1.9.3 1.2.2.3.6.4.9.4.5 0 .9-.2 1.3-.5l.4 1c-.5.4-1.2.6-1.9.6-.9.1-1.7-.2-2.2-.7z" fill="white"/>
              </svg>
              <span className="text-[13px] md:text-[15px] font-bold tracking-[0.15em] text-white uppercase pt-1.5">Partner</span>
            </div>
          </div>

          {/* AWS */}
          <div className="flex items-center justify-center w-full py-4 md:py-4 pt-6 md:pt-4">
            <div className="flex flex-col items-start relative pt-2">
              <div className="flex items-baseline space-x-2.5">
                <span className="text-[30px] md:text-[36px] font-black tracking-tighter text-white lowercase leading-none">aws</span>
                <span className="text-[15px] md:text-[17px] font-normal text-white/80 tracking-tight">partner</span>
              </div>
              <span className="text-[13px] md:text-[15px] font-light text-white/70 tracking-widest uppercase leading-none mt-1.5 ml-0.5">network</span>
              {/* AWS Smile Arrow */}
              <svg width="48" height="12" viewBox="0 0 42 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-0 bottom-[-10px] md:w-[56px] md:h-[14px] md:bottom-[-12px]">
                <path d="M2 2C10.5 6.5 23.5 8.5 35.5 2.5" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M33 3.5L37.5 1.5L36.5 6.5" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}