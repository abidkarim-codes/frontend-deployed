"use client";

import { useState } from "react";
import { getFaqsByService } from "@/data/services/service-faq"; // adjust import path as needed
import { FAQItem } from "@/data/services/service-faq";


interface ServiceFAQProps {
  serviceSlug: string;
}

export default function ServiceFAQ({ serviceSlug }: ServiceFAQProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = getFaqsByService(serviceSlug);

  if (!faqs.length) return null;

  return (
    <section className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-[#111827] font-bold text-[36px] md:text-[48px] lg:text-[60px] leading-none mb-20">
          Frequently asked questions
        </h2>

        <div className="w-full">
          <div className="border-t border-[#e5e7eb]" />

          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-start justify-between gap-6 py-10 text-left"
                >
                  <span className="text-[#111827] font-semibold text-[24px] md:text-[28px] leading-[1.2] pr-4">
                    {faq.question}
                  </span>

                  <span
                    className="flex-shrink-0 text-[#6b7280] mt-1"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    ) : (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-10 pr-12">
                    <p className="text-[18px] leading-[1.7] text-[#4b5563] max-w-5xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#e5e7eb]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}