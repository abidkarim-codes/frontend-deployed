"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const categories = [
  { label: "AI & Data Innovation", id: "ai-data" },
  { label: "Engineering", id: "engineering" },
  { label: "Advisory & Strategy", id: "advisory" },
  { label: "Cybersecurity", id: "cybersecurity" },
  { label: "Optimization & Quality", id: "optimization" },
  { label: "Cloud & Infrastructure", id: "cloud" },
];

const servicesByCategory: Record<string, { title: string; slug: string; description: string; isNew?: boolean }[]> = {
  "ai-data": [
    { title: "AI Agents", slug: "ai-agents", description: "Use AI agents to streamline workflows, decisions, and cut costs.", isNew: true },
    { title: "Intelligent Automation", slug: "intelligent-automation", description: "Streamline operations with intelligent automation that boosts efficiency." },
    { title: "Machine Learning Solutions", slug: "machine-learning-solutions", description: "Unlock predictive insights and impact through end-to-end ML solutions." },
    { title: "Data Science & Predictive Analytics", slug: "data-science-predictive-analytics", description: "Forecast trends and power smarter decisions with advanced analytics." },
    { title: "Data Governance & BI", slug: "data-governance-bi", description: "Build a trusted data foundation for consistent, reliable intelligence." },
    { title: "GenAI Consulting & Workshops", slug: "genai-consulting-workshops", description: "Build your AI roadmap with expert strategy, readiness, and ROI clarity." },
    { title: "AI PoC & MVP Development", slug: "ai-poc-mvp-development", description: "Turn AI concepts into working pilots that prove value." },
    { title: "MLOps & AI Infrastructure", slug: "mlops-ai-infrastructure", description: "Reliable AI with automated pipelines and governed deployment." },
    { title: "Data Engineering & Integration", slug: "data-engineering-integration", description: "Connect silos, modernize pipelines, and deliver reliable data for AI." },
  ],
  "engineering": [
    { title: "Web Application Development", slug: "web-application-development", description: "Build scalable, performant web apps tailored to your business needs." },
    { title: "Mobile App Development", slug: "mobile-app-development", description: "Cross-platform and native mobile experiences that engage users." },
    { title: "API Development & Integration", slug: "api-development-integration", description: "Robust APIs that connect systems and power digital products." },
    { title: "SaaS Product Engineering", slug: "saas-product-engineering", description: "End-to-end SaaS development from architecture to delivery." },
    { title: "QA & Test Automation", slug: "qa-test-automation", description: "Ensure quality at every stage with automated testing pipelines." },
    { title: "UI/UX Design", slug: "ui-ux-design", description: "User-centered design that drives engagement and conversion." },
    { title: "Legacy System Modernization", slug: "legacy-system-modernization", description: "Migrate and modernize legacy applications for today's demands." },
    { title: "Embedded & IoT Solutions", slug: "embedded-iot-solutions", description: "Connected device software from firmware to cloud integration." },
  ],
  
  "advisory": [
    {
      "title": "Discovery Workshops",
      "slug": "discovery-workshops",
      "description": "Align teams, validate assumptions, and uncover risks through discovery."
    },
    {
      "title": "Technical Feasibility Study",
      "slug": "technical-feasibility-study",
      "description": "Evaluate feasibility, architecture, and risks to ensure your idea can scale."
    },
    {
      "title": "Product Strategy",
      "slug": "product-strategy",
      "description": "Align teams with a shared vision, user insights, and a roadmap for growth."
    },
    {
      "title": "UI/UX Design Workshops",
      "slug": "ui-ux-design-workshops",
      "description": "Use design thinking to refine requirements and map user journeys."
    },
    {
      "title": "Digital Transformation Consulting",
      "slug": "digital-transformation-consulting",
      "description": "Modernize architecture, data, and workflows to enable AI-ready growth."
    },
    {
      "title": "Innovation & Emerging Tech Advisory",
      "slug": "innovation-emerging-tech-advisory",
      "description": "Evaluate new tech and evolve your architecture, data, and workflows."
    }
  ]
,
  "cybersecurity": [
    { title: "Security Assessment & Audits", slug: "security-assessment-audits", description: "Identify vulnerabilities before attackers do." },
    { title: "Penetration Testing", slug: "penetration-testing", description: "Simulate real-world attacks to validate your defenses." },
    { title: "Cloud Security", slug: "cloud-security", description: "Protect cloud workloads with best-practice security controls." },
    { title: "Compliance & Risk Management", slug: "compliance-risk-management", description: "Navigate regulatory requirements with confidence." },
    { title: "Identity & Access Management", slug: "identity-access-management", description: "Control who accesses what across your organization." },
    { title: "Security Operations (SOC)", slug: "security-operations-soc", description: "24/7 monitoring and incident response capabilities." },
  ],
  "optimization": [
    {
      "title": "Software Audit",
      "slug": "software-audit",
      "description": "Audit your systems and pipelines to uncover bottlenecks and risks."
    },
    {
      "title": "UX Audit",
      "slug": "ux-audit",
      "description": "Find usability gaps and remove friction with an expert-led UX audit."
    },
    {
      "title": "Process Optimization",
      "slug": "process-optimization",
      "description": "Optimize cycle times by fixing and automating inefficient workflows."
    },
    {
      "title": "Application Performance Optimization",
      "slug": "application-performance-optimization",
      "description": "Diagnose and fix performance issues to improve speed and scalability."
    },
    {
      "title": "Quality Assurance & Testing",
      "slug": "quality-assurance-testing",
      "description": "Boost product stability with end-to-end QA, testing, and validation."
    }
  ],
  "cloud": [
    {
      "title": "Cloud Strategy & Architecture",
      "slug": "cloud-strategy-architecture",
      "description": "Build a trusted data foundation for consistent, actionable intelligence."
    },
    {
      "title": "Cloud Migration",
      "slug": "cloud-migration",
      "description": "Migrate confidently with a cloud approach that reduces disruption."
    },
    {
      "title": "Infrastructure Modernization",
      "slug": "infrastructure-modernization",
      "description": "Modernize legacy systems with secure infrastructure for automation."
    },
    {
      "title": "Cloud Engineering",
      "slug": "cloud-engineering",
      "description": "Build secure, automated, cloud-native systems."
    },
    {
      "title": "CloudOps & DevOps",
      "slug": "cloudops-devops",
      "description": "Automate delivery and strengthen cloud ops for stable deployments."
    },
    {
      "title": "Support & Managed Cloud Services",
      "slug": "support-managed-cloud-services",
      "description": "Reduce outages with 24/7 cloud monitoring and optimization."
    },
    {
      "title": "Cloud Cost Optimization",
      "slug": "cloud-cost-optimization",
      "description": "Cut cloud costs with rightsizing, tuning, and FinOps practices."
    },
    {
      "title": "Multi-Cloud Security & Compliance",
      "slug": "multi-cloud-security-compliance",
      "description": "Get unified threat visibility and security controls with compliance."
    }
  ]
  
  
};

const categoryLinks: Record<string, string> = {
  "ai-data": "/services/ai-data-innovation",
  "engineering": "/services/engineering",
  "advisory": "/services/advisory-strategy",
  "cybersecurity": "/services/cybersecurity",
  "optimization": "/services/optimization-quality",
  "cloud": "/services/cloud-infrastructure",
};

const categoryLabels: Record<string, string> = {
  "ai-data": "AI & Data Innovation",
  "engineering": "Engineering",
  "advisory": "Advisory & Strategy",
  "cybersecurity": "Cybersecurity",
  "optimization": "Optimization & Quality",
  "cloud": "Cloud & Infrastructure",
};

function RecognitionLogos() {
  return (
    <div className="mt-auto pt-6">
      <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.14em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 10 }}>
        Recognized by
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 2, fontWeight: 900, fontSize: 13, lineHeight: 1 }}>
          <span style={{ color: "#1a1a1a", fontStyle: "italic" }}>Inc.</span>
          <span style={{ color: "#e85d04", fontWeight: 900, fontSize: 13 }}>5000</span>
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
          <span style={{ color: "#5B21B6", fontWeight: 900, fontSize: 14, fontStyle: "italic" }}>IW</span>
          <span style={{ fontSize: 9, fontWeight: 700, color: "#5B21B6", lineHeight: 1.1, letterSpacing: "0.03em" }}>INSPIRING<br />WORKPLACES</span>
        </span>
        <span style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 17, color: "#1a1a1a", fontStyle: "italic" }}>Forbes</span>
      </div>
    </div>
  );
}

interface ServicesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "dark" | "light";
}

export default function ServicesDropdown({ isOpen, onClose, mode = "dark" }: ServicesDropdownProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("ai-data");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const services = servicesByCategory[activeCategory] ?? [];
  const left = services.slice(0, Math.ceil(services.length / 2));
  const right = services.slice(Math.ceil(services.length / 2));

  return (
    <>
      <div className="fixed inset-0 z-[90] bg-black/20 hidden md:block" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        role="dialog"
        aria-label="Services menu"
        className="fixed top-[80px] left-0 right-0 z-[95] shadow-2xl hidden md:block"
        style={{ borderTop: "2px solid #5B21B6", background: "#fff" }}
      >
        <div style={{ display: "flex", width: "100%", minHeight: 460 }}>

          {/* LEFT SIDEBAR */}
          <aside style={{
            width: 300, flexShrink: 0, background: "#f8f9fb",
            borderRight: "1px solid #e5e7eb", display: "flex",
            flexDirection: "column", padding: "28px 20px 28px 28px",
          }}>
            <nav style={{ flex: 1 }}>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveCategory(cat.id)}
                        onClick={() => setActiveCategory(cat.id)}
                        style={{
                          display: "flex", alignItems: "center", justifyContent: "space-between",
                          width: "100%", padding: "11px 14px", borderRadius: 6, border: "none",
                          cursor: "pointer", fontSize: 15, fontWeight: isActive ? 700 : 500,
                          textAlign: "left", background: isActive ? "#5B21B6" : "transparent",
                          color: isActive ? "#fff" : "#111827", transition: "background 0.15s, color 0.15s",
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                            (e.currentTarget as HTMLButtonElement).style.color = "#111827";
                          }
                        }}
                      >
                        <span>{cat.label}</span>
                        {isActive && (
                          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div style={{ marginTop: 20 }}>
                <Link
                  href="/services"
                  onClick={onClose}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "11px 16px", border: "1.5px solid #d1d5db", borderRadius: 6,
                    fontSize: 14, fontWeight: 500, color: "#111827", textDecoration: "none",
                    background: "#fff", transition: "border-color 0.15s",
                  }}
                >
                  View all services
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              </div>
            </nav>

            <RecognitionLogos />
          </aside>

          {/* MAIN CONTENT */}
          <main style={{ flex: 1, padding: "28px 48px 28px 40px", background: "#fff" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", color: "#9ca3af", textTransform: "uppercase", marginBottom: 24 }}>
              {categoryLabels[activeCategory]}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px 48px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {left.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}/`}
                    onClick={onClose}
                    style={{ display: "flex", alignItems: "flex-start", gap: 14, textDecoration: "none", color: "inherit" }}
                    className="group"
                  >
                    <span style={{ marginTop: 5, flexShrink: 0, width: 10, height: 10, background: "#374151", display: "inline-block" }} aria-hidden="true" />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 3, lineHeight: 1.35, display: "flex", alignItems: "center", gap: 8 }}>
                        {svc.title}
                        {svc.isNew && (
                          <span style={{ fontSize: 10, fontWeight: 700, background: "#ede9fe", color: "#5B21B6", borderRadius: 999, padding: "2px 8px", letterSpacing: "0.04em" }}>NEW</span>
                        )}
                      </p>
                      <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.55, margin: 0 }}>{svc.description}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {right.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}/`}
                    onClick={onClose}
                    style={{ display: "flex", alignItems: "flex-start", gap: 14, textDecoration: "none", color: "inherit" }}
                    className="group"
                  >
                    <span style={{ marginTop: 5, flexShrink: 0, width: 10, height: 10, background: "#374151", display: "inline-block" }} aria-hidden="true" />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 3, lineHeight: 1.35 }}>{svc.title}</p>
                      <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.55, margin: 0 }}>{svc.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid #e5e7eb" }}>
              <Link
                href={categoryLinks[activeCategory]}
                onClick={onClose}
                style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: "#6b7280", textDecoration: "none" }}
              >
                All {categoryLabels[activeCategory]} services
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </div>
          </main>

        </div>
      </div>
    </>
  );
}

// ==========================================
// MOBILE COMPONENT
// ==========================================
export function MobileServicesMenu({ onBack, onCloseMenu }: { onBack: () => void; onCloseMenu: () => void }) {
  const [openCategory, setOpenCategory] = useState<string>("AI & Data Innovation");

  const mobileCategories = categories.map((cat) => ({
    title: cat.label,
    id: cat.id,
    items: servicesByCategory[cat.id] ?? [],
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%", background: "#fff", color: "#000" }}>
      <button
        type="button"
        onClick={onBack}
        style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "18px 24px", fontSize: 17, fontWeight: 500,
          borderBottom: "1px solid rgba(0,0,0,0.1)", width: "100%",
          textAlign: "left", background: "#f8f9fa", border: "none", cursor: "pointer",
        }}
      >
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
        Services
      </button>

      <div style={{ display: "flex", flexDirection: "column", paddingBottom: 24 }}>
        {mobileCategories.map((category) => {
          const isOpen = openCategory === category.title;
          return (
            <div key={category.title} style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
              <button
                type="button"
                onClick={() => setOpenCategory(isOpen ? "" : category.title)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "16px 24px", fontSize: 16, fontWeight: 600,
                  width: "100%", textAlign: "left", border: "none", cursor: "pointer",
                  background: isOpen ? "#5B21B6" : "#fff",
                  color: isOpen ? "#fff" : "#000",
                  transition: "background 0.15s",
                }}
              >
                {category.title}
                <svg
                  width={18} height={18} viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                  style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div style={{
                overflow: "hidden",
                maxHeight: isOpen ? 1000 : 0,
                opacity: isOpen ? 1 : 0,
                transition: "max-height 0.3s ease, opacity 0.2s ease",
              }}>
                <ul style={{ listStyle: "none", margin: 0, padding: "0 0 8px 0" }}>
                  {category.items.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/services/${svc.slug}/`}
                        onClick={onCloseMenu}
                        style={{
                          display: "flex", alignItems: "center", gap: 16,
                          padding: "14px 24px", borderBottom: "1px solid #f3f4f6",
                          textDecoration: "none", color: "#111827",
                        }}
                      >
                        <span style={{ width: 8, height: 8, background: "#5B21B6", flexShrink: 0, display: "inline-block" }} />
                        <span style={{ fontSize: 15, fontWeight: 500 }}>{svc.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}