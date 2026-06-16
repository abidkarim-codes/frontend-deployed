'use client';

import Image from 'next/image';

const logos = [
  'SWAY',
  'LumaTax',
  'Adventist Risk Management Inc.',
  'Crowdbotics',
  'pendulum',
  'ABB',
  'Sterne Kessler',
  'SWAY',
  'LumaTax',
  'Adventist Risk Management Inc.',
  'Crowdbotics',
  'pendulum',
  'ABB',
  'Sterne Kessler',
];

export default function CompanyStory() {
  return (
    <section
      className="relative w-full flex flex-col overflow-hidden bg-[#0f0a1e]"
      style={{ minHeight: '100vh' }}
    >

      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85&fit=crop"
          alt="Modern glass building facade"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0" style={{ background: 'rgba(15, 10, 30, 0.75)' }} />
      </div>

      {/* ── Cards area ── */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 md:px-16 pt-12 pb-0">
        <div className="w-full max-w-[1060px] relative" style={{ height: 620 }}>

          {/* LEFT card — solid blue (OUR MISSION) */}
          <div
            className="absolute flex flex-col justify-between"
            style={{
              left: 0,
              top: 80,
              width: '43%',
              height: 520,
              background: '#7C3AED',
              padding: '44px 40px',
              zIndex: 2,
            }}
          >
            <div>
              <p style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(233, 213, 255, 0.8)',
                marginBottom: 20,
              }}>
                OUR MISSION
              </p>
              <h2 style={{
                fontSize: 36,
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1.18,
                letterSpacing: '-0.01em',
                margin: 0,
                textAlign: 'center',
              }}>
                We&apos;re here to help leaders build systems that last.
              </h2>
            </div>
            <p style={{
              fontSize: 15,
              fontWeight: 300,
              lineHeight: 1.8,
              color: 'rgba(233, 213, 255, 0.9)',
              margin: 0,
              textAlign: 'center',
            }}>
              For over 17 years, we have partnered with enterprises, SMBs,
              and product-led businesses to solve complex challenges
              through software engineering.
            </p>
          </div>

          {/* RIGHT card — glassmorphism (EST. 2008) */}
          <div
            className="absolute flex flex-col justify-between"
            style={{
              right: 0,
              top: 0,
              width: '51%',
              height: 550,
              background: 'rgba(124, 58, 237, 0.15)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.12)',
              padding: '36px 44px',
              zIndex: 2,
            }}
          >
            <div>
              <p style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(233, 213, 255, 0.8)',
                marginBottom: 16,
                textAlign: 'right',
              }}>
                EST. 2008
              </p>
              <h2 style={{
                fontSize: 36,
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1.18,
                letterSpacing: '-0.01em',
                margin: 0,
                textAlign: 'right',
              }}>
                tkxel was founded with a simple belief.
              </h2>
            </div>
            <p style={{
              fontSize: 15,
              fontWeight: 300,
              lineHeight: 1.8,
              color: 'rgba(233, 213, 255, 0.9)',
              margin: 0,
              textAlign: 'right',
            }}>
              As digital systems grew more interconnected and data-driven,
              organizations needed more than individual solutions. They needed
              platforms and operating models that could evolve over time.
            </p>
          </div>

        </div>
      </div>

      {/* ── Trusted by + scrolling logos ── */}
      <div className="relative z-10 w-full" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <p style={{
          textAlign: 'center',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: 'rgba(233, 213, 255, 0.7)',
          marginBottom: 28,
        }}>
          TRUSTED BY HUNDREDS
        </p>

        {/* Marquee */}
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div
            className="marquee-track"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 72,
              width: 'max-content',
              animation: 'marquee 22s linear infinite',
            }}
          >
            {logos.map((name, i) => (
              <span
                key={i}
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: 'rgba(233, 213, 255, 0.8)',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'rgba(196, 181, 253, 0.6)',
                  display: 'inline-block',
                  flexShrink: 0,
                }} />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

    </section>
  );
}