import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "../styles/modern-landing.css";
import SiteFooter from "@/components/common/SiteFooter";
import DigitalJourneyPage from "@/components/sections/home/CompanySuccess";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deployed",
  description: "Responsive shared layout with header and footer.",
  icons: {
    icon: "/black.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-950 dark:bg-[#131722] dark:text-slate-100 overflow-x-hidden">
        {/* Main content area (grows to fill space) */}
        <main className="flex flex-1 flex-col w-full">
          {children}
        </main>
        {/* Global Footer */}
        <SiteFooter />
      </body>
    </html>
  );
}