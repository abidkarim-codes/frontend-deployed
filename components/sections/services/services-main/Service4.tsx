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
    title: "Software Audit",
    slug: "software-audit",
    description: "Comprehensive review of your existing codebase, architecture, and dependencies to identify technical debt, vulnerabilities, and improvement opportunities.",
  },
  {
    title: "UX Audit",
    slug: "ux-audit",
    description: "Expert evaluation of your product's user experience to uncover friction points, accessibility gaps, and design inconsistencies that impact conversion and retention.",
  },
  {
    title: "Process Optimization",
    slug: "process-optimization",
    description: "Systematic analysis and redesign of operational workflows to eliminate bottlenecks, reduce waste, and improve team throughput across the delivery lifecycle.",
  },
  {
    title: "Performance Application Testing",
    slug: "performance-application-testing",
    description: "Load, stress, and benchmark testing to ensure your applications perform reliably under peak traffic and real-world usage conditions.",
  },
  {
    title: "FinOps",
    slug: "finops",
    description: "Financial accountability frameworks and tooling to optimize cloud spend, allocate costs accurately, and align engineering decisions with business value.",
  },
  {
    title: "Quality Assurance & Testing",
    slug: "quality-assurance-testing",
    description: "Boost product stability with end-to-end QA, testing, and validation.",
  },
  {
    title: "Support & Maintenance",
    slug: "support-maintenance",
    description: "Ongoing technical support, bug resolution, and proactive maintenance to keep your systems stable, secure, and continuously improving post-launch.",
  },
];

export default function OptimizationQuality() {
  return (
    <section id="optimization" className="w-full bg-white py-10 lg:py-14 box-border">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 xl:gap-24 items-start">

        {/* Left Column */}
        <div className="w-full lg:sticky lg:top-24 self-start space-y-6 lg:space-y-8 pt-1">
          {/* Lightning bolt icon */}
          <div className="inline-block">
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M30 4L10 30H24L22 48L42 22H28L30 4Z"
                fill="url(#boltGrad)"
              />
              <defs>
                <linearGradient
                  id="boltGrad"
                  x1="10"
                  y1="4"
                  x2="42"
                  y2="48"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-[1.2]">
            Optimization &amp; Quality
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base leading-relaxed max-w-xl font-normal">
            Improve performance, reliability, user experience, and operational
            efficiency through continuous optimization and quality assurance.
          </p>

          {/* CTA Link */}
          <div className="pt-2">
            <Link
              href="/services/optimization-quality"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-900 transition-all border-b border-transparent hover:border-gray-900 pb-0.5 group"
            >
              Go to Optimization &amp; Quality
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