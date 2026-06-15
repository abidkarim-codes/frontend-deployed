"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import ServicesDropdown, { MobileServicesMenu } from "./Servicedropdown";
import CompanyDropdown, { MobileCompanyMenu } from "./CompanyDropdown";

// Import your logos
import lightLogo from "../../public/white.png";
import darkLogo from "../../public/black.png";

const navLinks = [
  { label: "Services", href: "#", hasDropdown: true, isServices: true },
  { label: "Customers", href: "/customers" },
  { label: "Company", href: "#", hasDropdown: true, isCompany: true },
  { label: "Careers", href: "/careers" }, // Replaced Resources with Careers
];

export default function SiteHeader({ mode = "dark" }: { mode?: "dark" | "light" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  
  // Mobile specific state to handle drill-down menu
  const [mobileView, setMobileView] = useState<"main" | "services" | "company">("main");
  
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Clean up states on window resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
        setSearchOpen(false);
        setMobileView("main");
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleMenuClose = () => {
    setMenuOpen(false);
    setTimeout(() => setMobileView("main"), 300);
  };

  const isDark = mode === "dark";

  return (
    <>
      <header
        id="header"
        className={`site-header fixed top-0 left-0 right-0 z-[100] flex h-[80px] items-center justify-between px-6 sm:px-10 lg:px-14 transition-all duration-400 border-b backdrop-blur-xl shadow-sm ${
          isDark
            ? "border-white/10"
            : "bg-white border-black/10 shadow-md"
        }`}
        style={isDark ? { backgroundColor: "rgba(91, 33, 182, 0.4)" } : undefined}
      >
        {/* Logo - Switches dynamically based on isDark */}
        <Link href="/" className="flex items-center shrink-0">
          <img 
            src={isDark ? lightLogo.src : darkLogo.src} 
            alt="Logo" 
            className="h-[38px] w-auto object-contain transition-opacity duration-300"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-11 mr-auto ml-10 lg:ml-16">
          {navLinks.map((link) => {
            if (link.isServices) {
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => { setServicesOpen((v) => !v); setCompanyOpen(false); }}
                  className={`flex items-center gap-1.5 text-[18px] font-medium transition-opacity hover:opacity-60 whitespace-nowrap ${
                    isDark ? "text-white/90" : "text-black"
                  } ${servicesOpen ? "opacity-60" : ""}`}
                >
                  {link.label}
                  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={`opacity-70 pt-0.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              );
            }
            if (link.isCompany) {
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => { setCompanyOpen((v) => !v); setServicesOpen(false); }}
                  className={`flex items-center gap-1.5 text-[18px] font-medium transition-opacity hover:opacity-60 whitespace-nowrap ${
                    isDark ? "text-white/90" : "text-black"
                  } ${companyOpen ? "opacity-60" : ""}`}
                >
                  {link.label}
                  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={`opacity-70 pt-0.5 transition-transform duration-200 ${companyOpen ? "rotate-180" : ""}`}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`flex items-center gap-1.5 text-[18px] font-medium transition-opacity hover:opacity-60 whitespace-nowrap ${
                  isDark ? "text-white/90" : "text-black"
                }`}
              >
                {link.label}
                {link.hasDropdown && (
                  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="opacity-70 pt-0.5">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right (Search & CTA) */}
        <div className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className={`p-2 transition-opacity hover:opacity-100 ${isDark ? "text-white opacity-75" : "text-black opacity-75"}`}
            aria-label="Toggle search"
          >
            <svg width={24} height={24} fill="none" viewBox="0 0 20 20">
              <circle cx={8.5} cy={8.5} r={5.5} stroke="currentColor" strokeWidth={1.6} />
              <path d="M13 13l4 4" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
            </svg>
          </button>
          <Link
            href="/contact"
            className={`rounded-md px-5 py-2.5 text-[15px] font-semibold transition-all duration-200 border whitespace-nowrap ${
              isDark
                ? "bg-white text-black border-transparent hover:bg-gray-100"
                : "bg-transparent text-black border-black hover:bg-black hover:text-white"
            }`}
          >
            Get in touch
          </Link>
        </div>

        {/* Mobile controls (Search & Hamburger) */}
        <div className="flex md:hidden items-center gap-4">
          <button
            type="button"
            onClick={() => { setSearchOpen((v) => !v); setMenuOpen(false); }}
            className={`p-2 rounded-md transition-opacity hover:opacity-100 ${isDark ? "text-white opacity-80" : "text-black opacity-80"}`}
            aria-label="Toggle search"
          >
            {searchOpen ? (
              <svg width={24} height={24} fill="none" viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" /></svg>
            ) : (
              <svg width={24} height={24} fill="none" viewBox="0 0 20 20">
                <circle cx={8.5} cy={8.5} r={5.5} stroke="currentColor" strokeWidth={1.6} />
                <path d="M13 13l4 4" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => { setMenuOpen((v) => !v); setSearchOpen(false); }}
            className={`p-2 rounded-md transition-opacity hover:opacity-100 ${isDark ? "text-white opacity-80" : "text-black opacity-80"}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg width={26} height={26} fill="none" viewBox="0 0 22 22"><path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" /></svg>
            ) : (
              <svg width={26} height={26} fill="none" viewBox="0 0 22 22"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" /></svg>
            )}
          </button>
        </div>
      </header>

      {/* Services Dropdown — Desktop component overlay */}
      <ServicesDropdown isOpen={servicesOpen} onClose={() => setServicesOpen(false)} mode={mode} />

      {/* Company Dropdown — Desktop component overlay */}
      <CompanyDropdown isOpen={companyOpen} onClose={() => setCompanyOpen(false)} mode={mode} />

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div
          className={`mobile-menu fixed top-[80px] left-0 right-0 bottom-0 z-[99] flex flex-col md:hidden animate-in fade-in slide-in-from-top-2 duration-300 ${
            isDark ? "bg-[#1e0640]/98 backdrop-blur-xl" : "bg-[#f8f9fa] backdrop-blur-xl"
          }`}
        >
          <div className="w-full h-full overflow-y-auto">
            {/* Main Mobile Links */}
            {mobileView === "main" && (
              <div className="flex flex-col h-full animate-in fade-in slide-in-from-left-4 duration-300">
                <nav className="flex flex-col">
                  {navLinks.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => {
                        if (link.isServices) {
                          setMobileView("services");
                        } else if (link.isCompany) {
                          setMobileView("company");
                        } else {
                          handleMenuClose();
                        }
                      }}
                      className={`flex items-center justify-between px-6 py-5 text-[18px] font-medium border-b w-full text-left transition-colors ${
                        isDark ? "text-white/90 border-white/10 hover:bg-white/5" : "text-black border-black/10 hover:bg-black/5"
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.hasDropdown && (
                        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      )}
                    </button>
                  ))}
                </nav>
                <div className="px-6 py-6 mt-auto mb-6">
                  <Link
                    href="/contact"
                    onClick={handleMenuClose}
                    className="flex items-center justify-center rounded-md px-6 py-3.5 text-[16px] font-semibold bg-[#5B21B6] text-white hover:bg-[#7C3AED] transition-colors w-full"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            )}

            {/* Drill-down Services View */}
            {mobileView === "services" && (
              <MobileServicesMenu 
                onBack={() => setMobileView("main")} 
                onCloseMenu={handleMenuClose} 
              />
            )}

            {/* Drill-down Company View */}
            {mobileView === "company" && (
              <MobileCompanyMenu
                onBack={() => setMobileView("main")}
                onCloseMenu={handleMenuClose}
                mode={mode}
              />
            )}
          </div>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div
          className={`search-overlay fixed top-[80px] left-0 right-0 z-[98] animate-in fade-in slide-in-from-top-2 duration-300 ${
            isDark ? "bg-[#1e0640]/97 backdrop-blur-xl border-b border-white/10" : "bg-white/98 backdrop-blur-xl border-b border-black/10"
          }`}
        >
          <div className="flex items-center gap-4 px-6 sm:px-14 py-5">
            <svg width={22} height={22} fill="none" viewBox="0 0 20 20" className={isDark ? "text-white/50" : "text-black/40"}>
              <circle cx={8.5} cy={8.5} r={5.5} stroke="currentColor" strokeWidth={1.6} />
              <path d="M13 13l4 4" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search..."
              className={`flex-1 bg-transparent outline-none text-[18px] font-medium placeholder:font-normal ${
                isDark ? "text-white placeholder:text-white/40" : "text-black placeholder:text-black/40"
              }`}
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className={`text-[15px] font-medium transition-opacity hover:opacity-70 ${isDark ? "text-white/60" : "text-black/50"}`}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}