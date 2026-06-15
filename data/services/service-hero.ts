export interface ServiceHero {
  slug: string;
  service_name: string;
  title: string;
  shortDescription: string;
  title_quote: string;
  description: string;
  client_tag: string;
  clients: string[];
  button: {
    text: string;
    slug: string;
  };
}


export const servicesMap: Record<string, ServiceHero> = {
  "ai-agents": {
    slug: "ai-agents",
    service_name: "Agentic AI",
    title: "Agentic AI",
    shortDescription:
      "Custom AI agents that automate workflows, connect tools, and deliver measurable efficiency.",
    title_quote: "Build agents and copilots that move the needle",
    description:
      "Reimagine your operations with custom solutions where AI agents for business automate workflows, connect tools, and deliver measurable efficiency while optimizing costs.",
    client_tag: "OUR CLIENTS",
    clients: [
      "GreenGro Biologicals",
      "VISION INVEST",
      "CCOF",
      "canvs",
      "NAW (National Association of Wholesaler-Distributors)",
      "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "ai-agents",
    },
  },
  "intelligent-automation": {
    slug: "intelligent-automation",
    service_name: "Intelligent Automation",
    title: "Intelligent Automation",
    shortDescription:
        "Intelligent automation solutions powered by AI, RPA, and workflow engineering to streamline your operations.",
    title_quote: "Custom intelligence, engineered for your workflows",
    description:
        "Streamline operations with intelligent automation solutions powered by AI, RPA, workflow engineering, and smart agents. Build an automation ecosystem that reduces manual effort, improves accuracy, and drives measurable business impact across your organization.",
    client_tag: "FEATURED AI CLIENTS",
    clients: [
        "GreenGro Biologicals",
        "VISION INVEST",
        "CCOF",
        "canvs",
        "NAW (National Association of Wholesaler-Distributors)",
        "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "intelligent-automation",
    },
  },

  "machine-learning-solutions": {
    slug: "machine-learning-solutions",
    service_name: "Machine Learning Solutions",
    title: "Machine Learning Solutions",
    shortDescription:
        "Turn your data into predictive insights and automated actions with scalable machine learning built for real business outcomes.",
    title_quote: "Intelligent transformation with machine learning services",
    description:
        "Turn your data into predictive insights and automated actions with scalable machine learning built for real business outcomes.",
    client_tag: "FEATURED AI CLIENTS",
    clients: [
        "GreenGro Biologicals",
        "VISION INVEST",
        "CCOF",
        "canvs",
        "NAW (National Association of Wholesaler-Distributors)",
        "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "machine-learning-solutions",
    },
  },
  "data-science-predictive-analytics": {
    slug: "data-science-predictive-analytics",
    service_name: "Data Science & Predictive Analytics",
    title: "Data Science & Predictive Analytics",
    shortDescription:
        "Unlock the value of your data with advanced data science that forecasts outcomes, models behavior, and strengthens decisions.",
    title_quote: "Power your strategy with data–driven intelligence",
    description:
        "Unlock the value of your data with advanced data science that forecasts outcomes, models behavior, and strengthens decisions that drive growth.",
    client_tag: "OUR CLIENTS",
    clients: [
        "GreenGro Biologicals",
        "VISION INVEST",
        "CCOF",
        "canvs",
        "NAW (National Association of Wholesaler-Distributors)",
        "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "data-science-predictive-analytics",
    },
  },
  "data-governance-bi": {
    slug: "data-governance-bi",
    service_name: "Data Governance & Business Intelligence",
    title: "Data Governance & Business Intelligence",
    shortDescription:
        "Get clean, compliant, and insight-ready data across your entire ecosystem with comprehensive data governance.",
    title_quote: "Turn disconnected data Into trusted, actionable intelligence",
    description:
        "From data quality and metadata management to cloud warehouses, dashboards, and predictive analytics — get clean, compliant, and insight-ready data across your entire ecosystem.",
    client_tag: "OUR CLIENTS",
    clients: [
        "Replenium",
        "SIGNAL",
        "VISION INVEST",
    ],
    button: {
      text: "Learn More",
      slug: "data-governance-bi",
    },
  },

  "genai-consulting-workshops": {
    slug: "genai-consulting-workshops",
    service_name: "Generative AI Consulting & Workshop",
    title: "Generative AI Consulting & Workshop",
    shortDescription:
      "Identify high-impact opportunities, assess business readiness, and define a clear roadmap for AI adoption and measurable ROI.",
    title_quote: "Build your AI roadmap to ROI in just 1 day",
    description:
      "Start with a 1-day AI workshop to identify high-impact opportunities, assess your business readiness, and define a clear roadmap for adoption and measurable ROI.",
    client_tag: "FEATURED AI CLIENTS",
    clients: [
      "GreenGro Biologicals",
      "VISION INVEST",
      "CCOF",
      "canvs",
      "NAW (National Association of Wholesaler-Distributors)",
      "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "genai-consulting-workshops",
    },
  },
  "ai-poc-mvp-development": {
    slug: "ai-poc-mvp-development",
    service_name: "AI POC & MVP Development",
    title: "AI POC & MVP Development",
    shortDescription:
      "Turn AI ideas into validated, scalable solutions with high-performance PoCs and production-ready MVPs.",
    title_quote: "Build AI pilots that prove real business value",
    description:
      "Turn AI ideas into validated, scalable solutions. We help you identify the right use case, build high-performance PoCs, and launch production-ready MVPs that deliver measurable ROI.",
    client_tag: "FEATURED AI CLIENTS",
    clients: [
      "GreenGro Biologicals",
      "VISION INVEST",
      "CCOF",
      "canvs",
      "NAW (National Association of Wholesaler-Distributors)",
      "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "ai-poc-mvp-development",
    },
  },
  "mlops-ai-infrastructure": {
    slug: "mlops-ai-infrastructure",
    service_name: "MLOps & AI Infrastructure",
    title: "MLOps & AI Infrastructure",
    shortDescription:
      "Move from experimentation to production-ready AI with secure, automated, and scalable MLOps pipelines.",
    title_quote: "Build, deploy, and scale AI with confidence",
    description:
      "Move from experimentation to production-ready AI with secure, automated, and scalable MLOps and machine learning infrastructure.",
    client_tag: "FEATURED AI CLIENTS",
    clients: [
      "GreenGro Biologicals",
      "VISION INVEST",
      "CCOF",
      "canvs",
      "NAW (National Association of Wholesaler-Distributors)",
      "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "mlops-ai-infrastructure",
    },
  },
  "data-engineering-integration": {
    slug: "data-engineering-integration",
    service_name: "Data Engineering & Integration",
    title: "Data Engineering & Integration",
    shortDescription:
      "Build a connected data foundation that eliminates silos, establishes trust, and enables data-driven innovation.",
    title_quote: "Build a scalable, secure, and AI-ready data ecosystem",
    description:
      "Build a connected data foundation that eliminates silos, establishes trust, and enables data-driven innovation, scalability, and AI-readiness.",
    client_tag: "FEATURED AI CLIENTS",
    clients: [
      "GreenGro Biologicals",
      "VISION INVEST",
      "CCOF",
      "canvs",
      "NAW (National Association of Wholesaler-Distributors)",
      "SLAVA BLAZER PHOTOGRAPHY",
    ],
    button: {
      text: "Learn More",
      slug: "data-engineering-integration",
    },
  },
  "discovery-workshops": {
    slug: "discovery-workshops",
    service_name: "Discovery Workshops",
    title: "Discovery Workshops",
    shortDescription: "Align teams, validate assumptions, and uncover risks through discovery.",
    title_quote: "Strategic Product Discovery Workshops for Predictable Project Delivery",
    description: "A structured discovery workshop that gives your team direction, reduces risk, and turns ideas into a clear, actionable roadmap.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "discovery-workshops",
    },
  },
  "product-strategy": {
    slug: "product-strategy",
    service_name: "Product Strategy",
    title: "Product Strategy",
    shortDescription: "Align teams with a shared vision, user insights, and a roadmap for growth.",
    title_quote: "A strategy that connects your product to your users.",
    description: "Teams move fast, markets shift fast, and products drift fast. tkxel helps you understand where your product stands today, where value can actually be created, and how to align engineering, design and business around a roadmap that delivers.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "product-strategy",
    },
  },
  "digital-transformation-consulting": {
    slug: "digital-transformation-consulting",
    service_name: "Digital Transformation Consulting",
    title: "Digital Transformation Consulting",
    shortDescription: "Modernize architecture, data, and workflows to enable AI-ready growth.",
    title_quote: "Modernize for the AI era with an actionable transformation strategy",
    description: "We stabilize legacy systems, redesign critical workflows, upgrade digital products, and prepare your architecture, data, and operations for AI-driven intelligence across the entire business.",
    client_tag: "OUR CLIENTS",
    clients: [
      "Signal",
      "ABB",
      "canvs AI",
      "Sterne Kessler"
    ],
    button: {
      text: "Learn More",
      slug: "digital-transformation-consulting",
    },
  },
  "technical-feasibility-study": {
    slug: "technical-feasibility-study",
    service_name: "Technical Feasibility Study",
    title: "Technical Feasibility Study",
    shortDescription: "Evaluate feasibility, architecture, and risks to ensure your idea can scale.",
    title_quote: "Validate your idea before you invest",
    description: "Validate your product idea before investing. Our team assesses technical viability, architecture, integrations, risks, and costs to ensure your solution can scale reliably in the real world.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "technical-feasibility-study",
    },
  },
  "ui-ux-design-workshops": {
    slug: "ui-ux-design-workshops",
    service_name: "UI/UX Design Workshops",
    title: "UI/UX Design Workshops",
    shortDescription: "Use design thinking to refine requirements and map user journeys.",
    title_quote: "Expert UX/UI design workshop",
    description: "Get a focused, collaborative UI/UX design workshop session that helps you refine requirements, reduce assumptions, and make informed design decisions using structured design thinking workshop methods and facilitated activities.",
    client_tag: "OUR CLIENTS",
    clients: [
      "7-Eleven",
      "Barclays",
      "digno",
      "encore",
      "Groupon"
    ],
    button: {
      text: "Learn More",
      slug: "ui-ux-design-workshops",
    },
  },
  "innovation-emerging-tech-advisory": {
    slug: "innovation-emerging-tech-advisory",
    service_name: "Innovation & Emerging Tech Advisory",
    title: "Innovation & Emerging Tech Advisory",
    shortDescription: "Evaluate new tech and evolve your architecture, data, and workflows.",
    title_quote: "Cut through hype and invest in emerging tech with confidence",
    description: "Separate real opportunities from noise. Partner with us to shape practical, commercially grounded strategies for adopting AI, automation and next-generation technologies in ways that strengthen your business.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "innovation-emerging-tech-advisory",
    },
  },
  "software-audit": {
    slug: "software-audit",
    service_name: "Software Audit",
    title: "Software Audit",
    shortDescription: "Audit your systems and pipelines to uncover bottlenecks and risks.",
    title_quote: "Comprehensive software audits for code, architecture and quality",
    description: "A structured assessment of your software's code, architecture, performance, security, and development processes, aligned with ISO9001, CMMI ML3, and major compliance standards including HIPAA, SOC2, and GDPR.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "software-audit",
    },
  },
  "process-optimization": {
    slug: "process-optimization",
    service_name: "Process Optimization",
    title: "Process Optimization",
    shortDescription: "Optimize cycle times by fixing and automating inefficient workflows.",
    title_quote: "Optimize, automate and standardize business processes",
    description: "We refine workflows, eliminate friction and introduce automation using BPM, Lean/Six Sigma and change management to improve cycle times and operational responsiveness.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "process-optimization",
    },
  },
  "quality-assurance-testing": {
    slug: "quality-assurance-testing",
    service_name: "Quality Assurance & Testing",
    title: "Quality Assurance & Testing",
    shortDescription: "Boost product stability with end-to-end QA, testing, and validation.",
    title_quote: "Strengthen your product with software QA and testing",
    description: "Catch defects early, validate functionality, and ensure your product performs reliably across every device and environment. Our QA testing services combine manual testing, automation frameworks, and continuous validation to reduce risk and improve release quality.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "quality-assurance-testing",
    },
  },
  "ux-audit": {
    slug: "ux-audit",
    service_name: "UX Audit",
    title: "UX Audit",
    shortDescription: "Find usability gaps and remove friction with an expert-led UX audit.",
    title_quote: "Expert UX Audit Services to Maximize Your Digital Conversions",
    description: "Identify what slows users down, where they drop off, and why your product underperforms. Our UX audit services combine expert evaluation, data-driven insights, and actionable recommendations to help you improve the full experience.",
    client_tag: "OUR CLIENTS",
    clients: [
      "Nokia",
      "peopleguru",
      "NBCUniversal",
      "Groupon",
      "encore",
      "digno"
    ],
    button: {
      text: "Learn More",
      slug: "ux-audit",
    },
  },
  "application-performance-optimization": {
    slug: "application-performance-optimization",
    service_name: "Application Performance Optimization",
    title: "Application Performance Optimization",
    shortDescription: "Diagnose and fix performance issues to improve speed and scalability.",
    title_quote: "Full-stack performance tuning for high-growth digital products",
    description: "End-to-end performance engineering across applications, databases, APIs, and cloud infrastructure. Improve responsiveness, throughput, stability, and cost efficiency through systematic tuning built around real-world usage patterns.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "application-performance-optimization",
    },
  },
  "cloud-strategy-architecture": {
    slug: "cloud-strategy-architecture",
    service_name: "Cloud Strategy & Architecture",
    title: "Cloud Strategy & Architecture",
    shortDescription: "Design a secure, cost-efficient, and AI-ready cloud foundation built for resilience.",
    title_quote: "Build cloud architecture and strategy that scales your business",
    description: "Design a secure, cost-efficient, and AI-ready cloud foundation with an architecture built for long-term resilience, governance, and measurable business impact.",
    client_tag: "WE'VE OPTIMIZED FOR",
    clients: [
      "Groupon",
      "Marlee",
      "Knowles",
      "ABB",
      "Canvs AI"
    ],
    button: {
      text: "Learn More",
      slug: "cloud-strategy-architecture",
    },
  },
  "infrastructure-modernization": {
    slug: "infrastructure-modernization",
    service_name: "Infrastructure Modernization",
    title: "Infrastructure Modernization",
    shortDescription: "Transform legacy systems into scalable, cloud-ready architecture.",
    title_quote: "Transform legacy systems into scalable, cloud-ready infrastructure",
    description: "Analysis, architecture design, and integration services to modernize infrastructure and accelerate innovation.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "infrastructure-modernization",
    },
  },
  "cloudops-devops": {
    slug: "cloudops-devops",
    service_name: "CloudOps & DevOps",
    title: "CloudOps & DevOps",
    shortDescription: "Maintain stable, high-performing environments with continuous management and automation.",
    title_quote: "Strengthening your cloud from the inside out",
    description: "When your cloud performs reliably, your teams can focus on building. Partner with us to keep your environment steady and ready for whatever comes next.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "cloudops-devops",
    },
  },
  "cloud-cost-optimization": {
    slug: "cloud-cost-optimization",
    service_name: "Cloud Cost Optimization",
    title: "Cloud Cost Optimization",
    shortDescription: "Eliminate infrastructure waste and significantly cut down your monthly cloud spend.",
    title_quote: "Take control of your cloud spend and save up to 70%",
    description: "Analyze your cloud infrastructure to identify inefficiencies, eliminate waste, and implement strategic scaling models to maximize cloud efficiency and reduce operational expenses.",
    client_tag: "WE'VE OPTIMIZED FOR",
    clients: [
      "ABB",
      "Canvs AI",
      "Sterne Kessler",
      "Centraleyes",
      "Groupon",
      "Marlee"
    ],
    button: {
      text: "Learn More",
      slug: "cloud-cost-optimization",
    },
  },
  "cloud-migration": {
    slug: "cloud-migration",
    service_name: "Cloud Migration",
    title: "Cloud Migration",
    shortDescription: "Modernize your infrastructure with a stable, transparent, and high-ROI migration strategy.",
    title_quote: "Migrate to the cloud with a strategy built for stability and ROI",
    description: "Modernize your infrastructure with a migration process engineered to keep timelines stable, costs transparent, and outcomes clearly defined.",
    client_tag: "WE'VE OPTIMIZED FOR",
    clients: [
      "Adventist Risk Management",
      "Lumatax",
      "Vpay",
      "Signal",
      "Cireson",
      "Knowles"
    ],
    button: {
      text: "Learn More",
      slug: "cloud-migration",
    },
  },
  "cloud-engineering": {
    slug: "cloud-engineering",
    service_name: "Cloud Engineering",
    title: "Cloud Engineering",
    shortDescription: "Build secure, automated, and scalable platforms using cloud-native architecture and DevOps best practices.",
    title_quote: "Build, automate, and scale with cloud you can trust",
    description: "Cloud platforms that are secure, automated, and built to scale using cloud-native architecture, IaC, automation, CI/CD, Kubernetes, and SRE best practices.",
    client_tag: "AWARDS",
    clients: [
      "Inc. 5000",
      "Forbes",
      "Inspiring Workplaces",
      "Financial Times"
    ],
    button: {
      text: "Learn More",
      slug: "cloud-engineering",
    },
  },
  "support-managed-cloud-services": {
    slug: "support-managed-cloud-services",
    service_name: "Support & Managed Cloud Services",
    title: "Support & Managed Cloud Services",
    shortDescription: "Ensure 24/7 reliability, monitoring, and security across AWS, Azure, and GCP environments.",
    title_quote: "Cloud that stays stable, supported and under control",
    description: "When your cloud runs reliably, your teams can move faster. tkxel provides steady, 24/7 operations across AWS, Azure and GCP - monitoring, maintaining and securing your environment so you can build without interruption.",
    client_tag: "WE'VE OPTIMIZED FOR",
    clients: [
      "Sway",
      "ProfitOptics",
      "Adventist Risk Management",
      "Lumatax",
      "Marlee"
    ],
    button: {
      text: "Learn More",
      slug: "support-managed-cloud-services",
    },
  },
  "multi-cloud-security-compliance": {
    slug: "multi-cloud-security-compliance",
    service_name: "Multi Cloud Security & Compliance",
    title: "Multi Cloud Security & Compliance",
    shortDescription: "Protect hybrid and multi-cloud workloads with a zero-trust compliance and security framework.",
    title_quote: "Secure every cloud with a unified security & compliance strategy",
    description: "Protect your workloads across AWS, Azure, GCP, and hybrid environments with a security framework engineered for governance, continuous compliance, and zero-trust oversight.",
    client_tag: "WE'VE OPTIMIZED FOR",
    clients: [
      "Canvs AI",
      "Sterne Kessler",
      "Centraleyes",
      "Groupon",
      "Marlee"
    ],
    button: {
      text: "Learn More",
      slug: "multi-cloud-security-compliance",
    },
  },
};
export const getServiceBySlug = (slug: string): ServiceHero | undefined => {
  return servicesMap[slug];
};

export const getAllServiceSlugs = (): string[] => {
  return Object.keys(servicesMap);
};

export const getAllServices = (): ServiceHero[] => {
  return Object.values(servicesMap);
};