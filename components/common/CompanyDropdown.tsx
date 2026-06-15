"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const companyLinks = [
  {
    label: "About Us",
    description: "Who we are, our mission, and how we make a difference",
    href: "/about",
  },
  {
    label: "How We Work",
    description: "Our methodology for delivering reliable, future-proof software",
    href: "/how-we-work",
  },
  {
    label: "AI-First Company",
    description: "Our approach to building intelligent, scalable solutions",
    href: "/ai-first",
    badge: "NEW",
  },
];

const featuredItem = {
  image: "/featured-news.jpg",
  title: "tkxel Honored at the 2025 Inc. 5000 Gala in Phoenix, AZ",
  href: "/news/inc-5000",
  readLabel: "Read the news",
};

interface CompanyDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "dark" | "light";
}

export default function CompanyDropdown({
  isOpen,
  onClose,
  mode = "dark",
}: CompanyDropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handler);
    }
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, onClose]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handler);
    }
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Completely unmount when closed to prevent browser rendering hangs
  if (!isOpen) return null;

  const isDark = mode === "dark";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[90] hidden md:block bg-black/20 backdrop-blur-[2px] animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dropdown panel */}
      <div
        ref={ref}
        className={`fixed top-[80px] left-0 right-0 z-[95] hidden md:flex origin-top animate-in fade-in slide-in-from-top-2 duration-200 ease-out ${
          isDark
            ? "bg-white/[0.97] border-b border-black/10"
            : "bg-white border-b border-black/10"
        }`}
        style={{ boxShadow: "0 12px 48px 0 rgba(0,0,0,0.10)" }}
        role="dialog"
        aria-label="Company menu"
      >
        <div className="w-full max-w-[1280px] mx-auto flex">
          {/* Left: Links — 60% */}
          <div className="flex-1 px-14 py-10 grid grid-cols-2 gap-x-10 gap-y-8 content-start">
            {companyLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="group flex gap-3 items-start"
              >
                {/* Square bullet */}
                <span className="mt-[5px] shrink-0 w-[10px] h-[10px] rounded-[2px] bg-[#1e3a8a] group-hover:bg-[#2563EB] transition-colors" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="text-[11px] font-semibold bg-[#dbeafe] text-[#1d4ed8] rounded-full px-2.5 py-0.5 tracking-wide">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#6b7280] leading-snug max-w-[220px]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div className="w-px bg-black/[0.07] my-8" />

          {/* Right: Featured — 40% */}
          <div className="w-[380px] shrink-0 px-10 py-10 bg-[#f0f4ff]/60 flex flex-col">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#9ca3af] uppercase mb-4">
              Featured
            </p>
            <Link href={featuredItem.href} onClick={onClose} className="group flex flex-col gap-4">
              {/* Featured image placeholder */}
              <div
                className="w-full aspect-[16/8] rounded-xl overflow-hidden relative flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #bfdbfe 0%, #93c5fd 40%, #2563eb 75%, #1e3a8a 100%)",
                }}
              >
                {/* Inc. 5000 style badge */}
                <div className="text-center">
                  <p className="font-black text-[26px] text-[#111827] leading-tight tracking-tight">
                    Inc.<span className="text-[#2563EB]">5000</span>
                  </p>
                  <p className="text-[10px] font-bold tracking-widest text-[#374151] uppercase">
                    Conference &amp; Gala
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors leading-snug">
                  {featuredItem.title}
                </h3>
                <span className="inline-flex items-center gap-1 mt-2 text-[13px] text-[#6b7280] group-hover:text-[#2563EB] transition-colors font-medium">
                  {featuredItem.readLabel}
                  <svg width={14} height={14} viewBox="0 0 20 20" fill="none">
                    <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Mobile drill-down for Company ──────────────────────────────────────────

interface MobileCompanyMenuProps {
  onBack: () => void;
  onCloseMenu: () => void;
  mode?: "dark" | "light";
}

export function MobileCompanyMenu({
  onBack,
  onCloseMenu,
  mode = "dark",
}: MobileCompanyMenuProps) {
  const isDark = mode === "dark";

  return (
    <div
      className={`flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300`}
    >
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className={`flex items-center gap-2 px-6 py-4 text-[15px] font-semibold border-b ${
          isDark
            ? "text-white/70 border-white/10 hover:bg-white/5"
            : "text-black/60 border-black/10 hover:bg-black/5"
        } transition-colors`}
      >
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
        Company
      </button>

      {/* Links */}
      <nav className="flex flex-col">
        {companyLinks.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onCloseMenu}
            className={`flex flex-col px-6 py-5 border-b transition-colors ${
              isDark
                ? "border-white/10 hover:bg-white/5"
                : "border-black/10 hover:bg-black/5"
            }`}
          >
            <span className={`flex items-center gap-2 text-[16px] font-semibold ${isDark ? "text-white" : "text-black"}`}>
              {item.label}
              {item.badge && (
                <span className="text-[10px] font-bold bg-[#dbeafe] text-[#1d4ed8] rounded-full px-2 py-0.5 tracking-wide">
                  {item.badge}
                </span>
              )}
            </span>
            <span className={`mt-1 text-[13px] leading-snug ${isDark ? "text-white/50" : "text-black/50"}`}>
              {item.description}
            </span>
          </Link>
        ))}
      </nav>

      {/* Featured */}
      <div className={`mx-6 mt-6 rounded-xl overflow-hidden border ${isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/[0.03]"}`}>
        <Link href={featuredItem.href} onClick={onCloseMenu} className="group block p-4">
          <p className={`text-[10px] font-bold tracking-[0.12em] uppercase mb-3 ${isDark ? "text-white/40" : "text-black/40"}`}>Featured</p>
          <div
            className="w-full aspect-[16/7] rounded-lg mb-3 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #bfdbfe 0%, #93c5fd 40%, #2563eb 75%, #1e3a8a 100%)" }}
          >
            <div className="text-center">
              <p className="font-black text-[20px] text-[#111827] leading-tight">Inc.<span className="text-[#2563EB]">5000</span></p>
              <p className="text-[9px] font-bold tracking-widest text-[#374151] uppercase">Conference &amp; Gala</p>
            </div>
          </div>
          <p className={`text-[13px] font-semibold leading-snug ${isDark ? "text-white" : "text-black"}`}>{featuredItem.title}</p>
          <span className="inline-flex items-center gap-1 mt-1.5 text-[12px] text-[#2563EB] font-medium">
            {featuredItem.readLabel}
            <svg width={12} height={12} viewBox="0 0 20 20" fill="none"><path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </Link>
      </div>
    </div>
  );
}