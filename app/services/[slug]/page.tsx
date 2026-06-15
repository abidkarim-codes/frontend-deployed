// app/services/[slug]/page.tsx

import {
  getServiceBySlug,
  getAllServiceSlugs,
  ServiceHero as ServiceHeroType,
} from "../../../data/services/service-hero";
import ServiceHero from "@/components/sections/services/ServiceHero";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import ServicesNavbar from "@/components/sections/services/ServicesNavbar";
import ChallengesSection from "@/components/sections/services/Challenges";
import Challenges2 from "@/components/sections/services/Challenges2";
import WhyChooseUsSection from "@/components/sections/services/WhyChooseUS";
import ServicesList from "@/components/sections/services/ServicesList";
import Process from "@/components/sections/services/Process";
import ServiceFAQ from "@/components/sections/services/ServiceFAQ";
import ServiceTools from "@/components/sections/services/ServicesTools";
import ServicesForm from "@/components/sections/services/ServiceForm";
import AwardsSection from "@/components/sections/services/ServicesAwards";
import CaseStudies from "@/components/sections/services/ServiceCases";
import Recognitions from "@/components/sections/home/CompanyRecognitions";


interface ServiceDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata(
  props: ServiceDetailPageProps
): Promise<Metadata> {
  const params = await props.params;
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} | Deployed`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage(
  props: ServiceDetailPageProps
) {
  const params = await props.params;
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <ServiceHero service={service} />
      <ServicesNavbar />

      {/* Dynamic Challenges Section Toggle */}
      {[
        "mlops-ai-infrastructure",
        "cloudops-devops",
        "cloud-engineering",
        "application-performance-optimization",
        "infrastructure-modernization",
        "quality-assurance-testing",
        "ux-audit",
        "product-strategy",
        "ui-ux-design-workshops",
        "process-optimization",
        "innovation-emerging-tech-advisory",
      ].includes(params.slug) ? (
        <Challenges2 slug={params.slug} />
      ) : (
        <ChallengesSection slug={params.slug} />
      )}

      {/* Dynamic Value Pillars Grid from Screenshot 2026-06-04 at 7.04.47 AM.jpg */}
      <WhyChooseUsSection slug={params.slug} />
      <CaseStudies />

      <ServicesList categorySlug={params.slug} />

      <Process categorySlug={params.slug} />
            <ServiceTools serviceSlug={params.slug} />
            <ServicesForm serviceSlug={params.slug} />

      <Recognitions/>

      <ServiceFAQ serviceSlug={params.slug} />
    </div>
  );
}
