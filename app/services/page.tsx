import React from "react";
import ServicesNav from "../../components/sections/services/services-main/NavBar";
import TopSection from "./../../components/sections/services/services-main/TopSection";
import AIDataInnovation from "@/components/sections/services/services-main/Service1";
import CloudInfrastructure from "@/components/sections/services/services-main/Service2";


import AdvisoryStrategy from "../../components/sections/services/services-main/Service3";
import OptimizationQuality from "@/components/sections/services/services-main/Service4";


export default function ServicesSection() {
  return (
    <div className="font-sans bg-white text-gray-900 selection:bg-purple-500 selection:text-white">
      <TopSection />

      <ServicesNav />

      <main className="max-w-7xl px-4 md:px-4 lg:px-16 pb-32">
        <AIDataInnovation />
        <div className="border-t border-gray-100" />
        <CloudInfrastructure />
        <div className="border-t border-gray-100" />
        <AdvisoryStrategy />
        <div className="border-t border-gray-100" />
        <OptimizationQuality />
      </main>
    </div>
  );
}