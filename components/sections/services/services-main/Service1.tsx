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
    title: "AI Agents",
    slug: "ai-agents",
    description: "Autonomous software entities designed to execute multi-step workflows and complex industrial operations independently.",
  },
  {
    title: "GenAI Consulting & Workshops",
    slug: "genai-consulting-workshops",
    description: "Strategic alignment sessions and engineering roadmap formulation to safely integrate LLMs into your enterprise workflows.",
  },
  {
    title: "Intelligent Automation",
    slug: "intelligent-automation",
    description: "End-to-end workflow orchestration combining AI models with traditional system processing pipelines.",
  },
  {
    title: "AI PoC & MVP Development",
    slug: "ai-poc-mvp-development",
    description: "Rapid prototyping and deployment of functional neural systems to validate business hypotheses in real-world environments.",
  },
  {
    title: "Machine Learning Solutions",
    slug: "machine-learning-solutions",
    description: "Custom predictive models, neural classification systems, and regression architectures engineered for massive scale.",
  },
  {
    title: "MLOps & AI Infrastructure",
    slug: "mlops-ai-infrastructure",
    description: "Robust deployment pipelines, automated continuous training loops, and high-performance cloud cluster configurations.",
  },
  {
    title: "Data Science & Predictive Analytics",
    slug: "data-science-predictive-analytics",
    description: "Deep statistical extraction engines turning raw historical datasets into actionable future operational forecasts.",
  },
  {
    title: "Data Engineering & Integration",
    slug: "data-engineering-integration",
    description: "High-throughput ETL pipelines and optimized modern data warehouse models that break down isolated information silos.",
  },
  {
    title: "Data Governance & Business Intelligence",
    slug: "data-governance-bi",
    description: "Comprehensive data policy enforcement frameworks paired with low-latency interactive tracking dashboards.",
  },
];

export default function AIDataInnovation() {
  return (
    <section id="ai-data" className="w-full bg-white py-10 lg:py-14 box-border">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 xl:gap-24 items-start">

        {/* Left Column — sticky: scrolls with page, stops at component bottom */}
        <div className="w-full lg:sticky lg:top-24 self-start space-y-6 lg:space-y-8 pt-1">
          <div className="inline-block">
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M26 2 C26 2 28 18 38 26 C28 34 26 50 26 50 C26 50 24 34 14 26 C24 18 26 2 26 2Z"
                fill="url(#sparkleGrad)"
              />
              <defs>
                <linearGradient
                  id="sparkleGrad"
                  x1="14"
                  y1="2"
                  x2="38"
                  y2="50"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-[1.2]">
            AI &amp; Data Innovation
          </h2>

          <p className="text-gray-600 text-base leading-relaxed max-w-xl font-normal">
            Turning your data into intelligent action that drives measurable
            business results and innovation across every department.
          </p>

          <div className="pt-2">
            <Link
              href="/services/ai-data-innovation"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-900 transition-all border-b border-transparent hover:border-gray-900 pb-0.5 group"
            >
              Go to AI &amp; Data Innovation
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