"use client";

import React from 'react';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'CHALLENGES', href: '#challenges' },
  { label: 'WHY CHOOSE US', href: '#why-choose-us' },
  { label: 'BENEFITS', href: '#benefits' },
  { label: 'CASE STUDIES', href: '#case-studies' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PROCESS', href: '#process' },
  { label: 'TOOLS & TECHNOLOGIES', href: '#tools' },
  { label: 'RECOGNITIONS', href: '#recognitions' },
];

export default function SectionNav() {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ul className="flex items-center justify-start gap-10 md:gap-14 py-5 whitespace-nowrap">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="text-[13px] font-medium tracking-[0.12em] text-gray-400 hover:text-gray-900 transition-colors duration-200 ease-in-out uppercase"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}