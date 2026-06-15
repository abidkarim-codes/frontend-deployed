"use client";

import React, { useState } from "react";
import {
  serviceProcessMap,
  getProcessByService,
  type ProcessStep,
  type ServiceProcessGroup,
} from "../../../data/services/service-process";

interface ProcessProps {
  categorySlug?: string;
}

function StackedDiamonds({ activeStep }: { activeStep: number }) {
  // 4 diamond layers stacked vertically — active one gets the solid purple
  const layers = [
    { y: 0   },
    { y: 60  },
    { y: 120 },
    { y: 180 },
  ];

  const W = 200; // half-width of diamond
  const H = 50;  // half-height of diamond
  const cx = 220; // center x

  return (
    <svg
      viewBox="0 0 440 280"
      // Upscaled raw visual container bounds from width 300 to 360 and height 210 to 252
      width="360"
      height="252"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {layers.map((layer, i) => {
        const cy = layer.y + H + 10;
        // Diamond points: top, right, bottom, left
        const points = `${cx},${cy - H} ${cx + W},${cy} ${cx},${cy + H} ${cx - W},${cy}`;
        const isActive = i === activeStep;

        return (
          <polygon
            key={i}
            points={points}
            fill={isActive ? "#5B21B6" : "#E9D5FF"}
            fillOpacity={isActive ? 1 : 0.55 - i * 0.05}
            style={{
              transition: "fill 0.4s ease, fill-opacity 0.4s ease",
            }}
          />
        );
      })}
    </svg>
  );
}

export default function Process({ categorySlug = "ai-agents" }: ProcessProps) {
  const [activeStep, setActiveStep] = useState(0);

  const processGroup: ServiceProcessGroup | undefined = serviceProcessMap[categorySlug];
  const steps: ProcessStep[] = getProcessByService(categorySlug);

  if (!processGroup || steps.length === 0) return null;

  const active = steps[activeStep];

  return (
    // Scaled global section layout metrics up (py-20 -> py-28, px-6 md:px-16 -> px-8 md:px-20)
    <section id='process' className="w-full bg-white py-28 px-8 md:px-20">
      <div className="max-w-[1400px] mx-auto w-full">

        {/* Heading Typography bumped up from text-4xl md:text-[52px] -> text-5xl md:text-[62px] */}
        <h2
          className="text-5xl md:text-[62px] font-extrabold text-[#0f172a] tracking-tight leading-[1.1] mb-16"
          style={{ fontFamily: "'Syne', 'DM Sans', sans-serif" }}
        >
          {processGroup.heading}
        </h2>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 mb-0" />

        {/* Main Grid Grid Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-gray-200">

          {/* Left Panel — Big Step Counter Index + Illustration Framework */}
          {/* Increased container thresholds: py-14 pr-12 min-h-[440px] -> py-16 lg:pr-16 min-h-[520px] */}
          <div className="flex flex-col justify-between py-16 lg:pr-16 border-b lg:border-b-0 lg:border-r border-gray-200 min-h-[520px]">
            <span
              // Scaled down text bounds from text-[96px]/[120px] -> text-[120px]/[160px]
              className="text-[120px] md:text-[160px] font-black text-[#0f172a] leading-none select-none"
              style={{ fontFamily: "'Syne', 'DM Sans', sans-serif", letterSpacing: "-5px" }}
            >
              {active.id}
            </span>

            <div className="flex items-center justify-center mt-6">
              <StackedDiamonds activeStep={activeStep} />
            </div>
          </div>

          {/* Right Panel — Interactive Step Accordion Feed */}
          <div className="flex flex-col divide-y divide-gray-200">
            {steps.map((step, idx) => {
              const isOpen = idx === activeStep;
              return (
                <button
                  key={step.id}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  // Expanded row interactive padding boundaries from px-8 py-7 -> px-10 py-9
                  className="text-left w-full px-10 py-9 focus:outline-none group transition-colors duration-200"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      // Step index label shifted from text-sm -> text-base
                      className="text-base font-mono text-gray-400 w-8 shrink-0"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {step.id}
                    </span>
                    <h3
                      // Header link text scaled up from text-2xl md:text-[28px] -> text-3xl md:text-[34px]
                      className={`text-3xl md:text-[34px] font-bold tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? "text-[#5B21B6]"
                          : "text-[#0f172a] group-hover:text-[#5B21B6]"
                      }`}
                      style={{ fontFamily: "'Syne', 'DM Sans', sans-serif" }}
                    >
                      {step.title}
                    </h3>
                  </div>

                  {/* Expandable Detail Panel */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      // Maximum content limit boundary parameter increased to adjust text footprint shift
                      isOpen ? "max-h-[400px] opacity-100 mt-6" : "max-h-0 opacity-0"
                    }`}
                  >
                    {/* Shifted indentation structure from pl-10 -> pl-14 */}
                    <div className="pl-14 space-y-3">
                      {/* Description body context copy scaled from text-[15px] -> text-[17px] */}
                      <p className="text-[17px] text-gray-600 leading-[1.75]">
                        {step.description}
                      </p>
                      
                      {/* Secondary utility lists structural text elements shifted from text-[14px] -> text-[15px] */}
                      <p className="text-[15px] text-gray-700 leading-relaxed">
                        <span className="font-semibold text-[#0f172a]">Deliverables: </span>
                        {step.deliverables}
                      </p>
                      <p className="text-[15px] text-gray-700">
                        <span className="font-semibold text-[#0f172a]">Duration: </span>
                        {step.duration}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}