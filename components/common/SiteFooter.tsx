"use client";

import React, { useState } from "react";

type FooterLink = {
  label: string;
  badge?: string;
};

const footerLinks: Record<string, FooterLink[]> = {
  "AI & Data Innovation": [
    { label: "GenAI Consulting & Workshops" },
    { label: "AI PoC & MVP Development" },
    { label: "AI Agents", badge: "TRENDING" },
    { label: "Machine Learning Solutions" },
    { label: "Intelligent Automation" },
    { label: "Data Engineering & Integration" },
    { label: "MLOps & AI Infrastructure" },
    { label: "Data Governance & Business Intelligence" },
    { label: "Data Science & Predictive Analytics" },
  ],
  "Advisory & Strategy": [
    { label: "All Services" },
    { label: "Our Customers" },
    { label: "Careers" },
  ],
  "Digital Product Engineering": [
    { label: "UI/UX Design" },
    { label: "POC Development" },
    { label: "Product Development" },
    { label: "Application Development" },
    { label: "Application Modernization" },
    { label: "AI Software Development", badge: "NEW" },
    { label: "Quality Assurance & Continuous Delivery" },
  ],
  "Cloud & Infrastructure": [
    { label: "Cloud Strategy & Architecture" },
    { label: "Cloud Migration" },
    { label: "Infrastructure Modernization" },
    { label: "Cloud Engineering" },
    { label: "CloudOps & DevOps" },
    { label: "Support & Managed Cloud Services" },
    { label: "Cloud Cost Optimization" },
    { label: "Multi Cloud Security & Compliance" },
  ],
  Cybersecurity: [
    { label: "Cybersecurity Consulting & Risk Assessment" },
    { label: "Governance, Risk & Compliance" },
    { label: "Application Security & Penetration Testing" },
    { label: "Data Security & Encryption" },
    { label: "Cloud Security" },
    { label: "Security Automation" },
  ],
  "Optimization & Quality": [
    { label: "Software Audit" },
    { label: "UX Audit" },
    { label: "Process Optimization" },
    { label: "FinOps" },
    { label: "Support & Maintenance" },
  ],
  "Solution Implementation": [
    { label: "Microsoft Dynamics 365" },
    { label: "Salesforce Implementation & Integration" },
    { label: "AWS Cloud Solutions" },
    { label: "Power BI Analytics Enablement" },
    { label: "MuleSoft & ServiceNow Integrations" },
  ],
  "Business Enablement": [
    { label: "Accounts & Finance Outsourcing" },
    { label: "HR & Recruitment Process Outsourcing" },
    { label: "Digital Marketing & Branding Services" },
    { label: "Back-Office Process Automation" },
  ],
  "Engagement Models": [
    { label: "Dedicated Team" },
    { label: "Offshore Development Center" },
    { label: "Fixed Price Projects" },
    { label: "Hybrid Delivery Model" },
  ],
};

const offices = [
  {
    flag: "🇺🇸",
    country: "USA",
    address: "11921 Freedom Drive, Two Fountain Square,\nSuite 550, Reston, VA 20190",
  },
  {
    flag: "🇸🇦",
    country: "Saudi Arabia",
    address: "Building 4236, Secondary 6253, King Saud St.,\nAn Nawras District, Dammam 32214",
  },
  {
    flag: "🇵🇹",
    country: "Portugal",
    address: "Avenida D. João II, 50 Edifício,\nR. do Mar Vermelho, 1990-095 Lisbon",
  },
  {
    flag: "🇵🇰",
    country: "Pakistan",
    address: "tkxel One World Building, Babar Block,\nGarden Town, Lahore 54000",
  },
];

const columns = [
  ["AI & Data Innovation", "Advisory & Strategy"],
  ["Digital Product Engineering", "Cloud & Infrastructure"],
  ["Cybersecurity", "Optimization & Quality"],
  ["Solution Implementation", "Business Enablement", "Engagement Models"],
];

function Badge({ text }: { text: string }) {
  const isTrending = text === "TRENDING";
  return (
    <span
      style={{
        display: "inline-block",
        marginLeft: "8px",
        padding: "1px 7px",
        borderRadius: "3px",
        fontSize: "9px",
        fontWeight: 700,
        letterSpacing: "0.05em",
        textTransform: "uppercase" as const,
        background: isTrending ? "#e05c2a" : "#7e22ce",
        color: "#fff",
        verticalAlign: "middle",
        lineHeight: "16px",
      }}
    >
      {text}
    </span>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
    </svg>
  );
}

export default function SiteFooter() {
  const [email, setEmail] = useState("");

  return (
    <footer
      style={{
        background: "#111214",
        color: "#d1d5db",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        fontSize: "13px",
        lineHeight: 1.5,
        width: "100%",
      }}
    >
      {/* Nav mega-menu area */}
      <div className="px-4 pt-12 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
        {columns.map((groups, colIdx) => (
          <div key={colIdx}>
            {groups.map((groupName) => {
              const items: FooterLink[] = footerLinks[groupName] ?? [];
              return (
                <div key={groupName} style={{ marginBottom: "32px" }}>
                  <h3
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#ffffff",
                      marginBottom: "14px",
                      marginTop: 0,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {groupName}
                  </h3>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {items.map((item) => (
                      <li key={item.label} style={{ marginBottom: "8px" }}>
                        <a
                          href="#"
                          style={{
                            color: "#9ca3af",
                            textDecoration: "none",
                            fontSize: "12.5px",
                            display: "inline-flex",
                            alignItems: "center",
                          }}
                          onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.color = "#ffffff")
                          }
                          onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.color = "#9ca3af")
                          }
                        >
                          {item.label}
                          {item.badge && <Badge text={item.badge} />}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid #1f2937" }} />

      {/* Brand + social + newsletter */}
      <div className="px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left */}
        <div>
          <div
            style={{
              marginBottom: "20px",
              fontSize: "28px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            tkxel
            <sup style={{ fontSize: "12px", fontWeight: 400, verticalAlign: "super" }}>®</sup>
          </div>

          <div style={{ marginBottom: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <a href="tel:+12029783410" style={{ color: "#9ca3af", textDecoration: "none" }}>
              +1 (202)-978-3410
            </a>
          </div>

          <div style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <a href="mailto:services@tkxel.com" style={{ color: "#9ca3af", textDecoration: "none" }}>
              services@tkxel.com
            </a>
          </div>

          <p style={{ color: "#6b7280", fontSize: "12.5px", maxWidth: "380px", marginBottom: "28px", marginTop: 0, lineHeight: 1.7 }}>
            tkxel is an award-winning global technology partner helping businesses modernize systems, integrate AI, and build custom software that drives lasting business impact.
          </p>

          <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" as const }}>
            {["AWS", "GCP", "MS", "SF", "ISO", "ISO 27001"].map((name) => (
              <div
                key={name}
                style={{
                  color: "#6b7280",
                  fontSize: "10px",
                  fontWeight: 700,
                  border: "1px solid #374151",
                  borderRadius: "4px",
                  padding: "3px 8px",
                  letterSpacing: "0.04em",
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "32px" }}>
          <div>
            <p
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase" as const,
                color: "#6b7280",
                marginBottom: "16px",
                marginTop: 0,
              }}
            >
              Find us elsewhere
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {[
                { icon: <LinkedInIcon />, label: "LinkedIn" },
                { icon: <InstagramIcon />, label: "Instagram" },
                { icon: <YouTubeIcon />, label: "YouTube" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    borderRadius: "6px",
                    border: "1px solid #374151",
                    color: "#9ca3af",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#6b7280";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#374151";
                    (e.currentTarget as HTMLElement).style.color = "#9ca3af";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase" as const,
                color: "#6b7280",
                marginBottom: "14px",
                marginTop: 0,
              }}
            >
              Subscribe to the newsletter
            </p>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  background: "#1a1d21",
                  border: "1px solid #374151",
                  borderRadius: "6px",
                  padding: "10px 14px",
                  color: "#d1d5db",
                  fontSize: "13px",
                  outline: "none",
                }}
              />
              <button
                onClick={() => setEmail("")}
                style={{
                  background: "#7e22ce",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px 18px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap" as const,
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "#6b21a8")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "#7e22ce")
                }
              >
                Subscribe
              </button>
            </div>
            <p style={{ color: "#6b7280", fontSize: "12px", margin: 0 }}>
              Stay connected with the latest updates from tkxel.
            </p>
          </div>
        </div>
      </div>

      {/* Offices divider */}
      <div style={{ borderTop: "1px solid #1f2937" }} />

      {/* Offices */}
      <div className="px-4 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {offices.map(({ flag, country, address }) => (
          <div key={country}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span style={{ fontSize: "16px" }}>{flag}</span>
              <span style={{ color: "#ffffff", fontWeight: 600, fontSize: "13px" }}>{country}</span>
            </div>
            <p
              style={{
                color: "#6b7280",
                fontSize: "12px",
                margin: 0,
                lineHeight: 1.6,
                whiteSpace: "pre-line" as const,
              }}
            >
              {address}
            </p>
          </div>
        ))}
      </div>
    </footer>
  );
}