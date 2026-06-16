"use client";

import React from "react";
import Link from "next/link";

interface ServiceItem {
  title: string;
  slug: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    title: "Discovery Workshops",
    slug: "discovery-workshops",
    description: "Structured collaborative sessions to uncover business challenges, align stakeholders, and define clear technology objectives.",
  },
  {
    title: "Technical Feasibility Study",
    slug: "technical-feasibility-study",
    description: "In-depth evaluation of proposed solutions against technical constraints, resource availability, and implementation risk.",
  },
  {
    title: "Product Strategy",
    slug: "product-strategy",
    description: "End-to-end product vision definition, market positioning, and roadmap planning to bring the right ideas to market faster.",
  },
  {
    title: "UI/UX Design Workshops",
    slug: "ui-ux-design-workshops",
    description: "Hands-on design thinking sessions that translate user needs into intuitive interfaces and seamless digital experiences.",
  },
  {
    title: "Digital Transformation Consulting",
    slug: "digital-transformation-consulting",
    description: "Holistic transformation programs covering people, process, and technology to modernize operations and unlock competitive advantage.",
  },
  {
    title: "Innovation & Emerging Tech Advisory",
    slug: "innovation-emerging-tech-advisory",
    description: "Forward-looking guidance on adopting emerging technologies — from AI and Web3 to IoT — to stay ahead of industry disruption.",
  },
];

export default function AdvisoryStrategy() {
  return (
    <section id="advisory" className="w-full bg-white py-10 lg:py-14 box-border">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 xl:gap-24 items-start">

        {/* Left Column */}
        <div className="w-full lg:sticky lg:top-24 self-start space-y-6 lg:space-y-8 pt-1">
          {/* Icon — two rounded chevron/quote shapes matching the screenshot */}
          <div className="inline-block">
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 10 C10 10 22 18 22 26 C22 34 10 42 10 42"
                stroke="url(#advisoryGrad1)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M26 10 C26 10 38 18 38 26 C38 34 26 42 26 42"
                stroke="url(#advisoryGrad2)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <defs>
                <linearGradient id="advisoryGrad1" x1="10" y1="10" x2="22" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
                <linearGradient id="advisoryGrad2" x1="26" y1="10" x2="38" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-[1.2]">
            Advisory &amp; Strategy
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base leading-relaxed max-w-xl font-normal">
            Define the right technology direction with expert guidance,
            feasibility validation, and transformation planning.
          </p>

          {/* CTA Link */}
          <div className="pt-2">
            <Link
              href="/services/advisory-strategy"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-900 transition-all border-b border-transparent hover:border-gray-900 pb-0.5 group"
            >
              Go to Advisory &amp; Strategy
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full divide-y divide-gray-200">
          {services.map((service, index) => (
            <Link
              key={index}
              href={`/services/${service.slug}/`}
              className="block group py-5 overflow-hidden transition-colors"
            >
              <div className="flex items-center gap-5">
                <span className="w-2 h-2 bg-gray-500 flex-shrink-0 transition-colors duration-200 group-hover:bg-[#5B21B6]" />
                <span className="text-lg text-gray-900 font-medium tracking-tight transition-colors duration-200 group-hover:text-[#5B21B6]">
                  {service.title}
                </span>
              </div>

              <div className="grid grid-rows-[1fr] opacity-100 pt-2 md:grid-rows-[0fr] md:opacity-0 md:pt-0 transition-all duration-300 ease-in-out md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-hover:pt-3 pl-7">
                <div className="overflow-hidden min-h-0">
                  <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-2xl font-normal">
                    {service.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}