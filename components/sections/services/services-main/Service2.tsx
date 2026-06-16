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
    title: "Cloud Strategy & Architecture",
    slug: "cloud-strategy-architecture",
    description: "Tailored cloud blueprints and strategic roadmaps aligned with your business goals, scalability needs, and long-term growth trajectory.",
  },
  {
    title: "Cloud Migration",
    slug: "cloud-migration",
    description: "Seamless end-to-end migration of legacy workloads and on-premise systems to modern cloud environments with minimal downtime.",
  },
  {
    title: "Infrastructure Modernization",
    slug: "infrastructure-modernization",
    description: "Transforming outdated infrastructure into agile, cloud-native architectures that accelerate delivery and reduce operational overhead.",
  },
  {
    title: "Cloud Engineering",
    slug: "cloud-engineering",
    description: "Expert design and implementation of resilient, high-availability cloud systems built for performance at enterprise scale.",
  },
  {
    title: "CloudOps & DevOps",
    slug: "cloudops-devops",
    description: "Streamlined CI/CD pipelines, infrastructure-as-code practices, and automated operations to accelerate software delivery cycles.",
  },
  {
    title: "Support & Managed Cloud Services",
    slug: "managed-cloud-services",
    description: "24/7 proactive monitoring, incident response, and ongoing optimization of your cloud environment by certified cloud engineers.",
  },
  {
    title: "Cloud Cost Optimization",
    slug: "cloud-cost-optimization",
    description: "Continuous rightsizing, reserved capacity planning, and waste elimination strategies to maximize your cloud ROI.",
  },
  {
    title: "Multi-Cloud Security & Compliance",
    slug: "multi-cloud-security-compliance",
    description: "Unified security posture management and regulatory compliance enforcement across AWS, Azure, GCP, and hybrid environments.",
  },
];

export default function CloudInfrastructure() {
  return (
    <section id="cloud" className="w-full bg-white py-10 lg:py-14 box-border">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 xl:gap-24 items-start">

        {/* Left Column */}
        <div className="w-full lg:sticky lg:top-24 self-start space-y-6 lg:space-y-8 pt-1">
          {/* Icon */}
          <div className="inline-block">
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="4" y="4" width="20" height="20" rx="4" fill="url(#cloudGrad1)" />
              <rect x="28" y="4" width="20" height="20" rx="4" fill="url(#cloudGrad2)" />
              <rect x="4" y="28" width="20" height="20" rx="4" fill="url(#cloudGrad3)" />
              <rect x="28" y="28" width="20" height="20" rx="4" fill="url(#cloudGrad4)" />
              <defs>
                <linearGradient id="cloudGrad1" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
                <linearGradient id="cloudGrad2" x1="28" y1="4" x2="48" y2="24" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
                <linearGradient id="cloudGrad3" x1="4" y1="28" x2="24" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
                <linearGradient id="cloudGrad4" x1="28" y1="28" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-[1.2]">
            Cloud &amp; Infrastructure
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base leading-relaxed max-w-xl font-normal">
            Build secure, scalable, and cost-efficient cloud foundations that
            support growth, modernization, and AI adoption.
          </p>

          {/* CTA Link */}
          <div className="pt-2">
            <Link
              href="/services/cloud-infrastructure"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-900 transition-all border-b border-transparent hover:border-gray-900 pb-0.5 group"
            >
              Go to Cloud &amp; Infrastructure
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