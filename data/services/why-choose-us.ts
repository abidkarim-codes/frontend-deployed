export interface ValuePillarCard {
  title: string;     
  description: string;
}

export interface ServiceValuePillars {
  heading: string;     
  cards: ValuePillarCard[];
}

export const serviceValuePillarsMap: Record<string, ServiceValuePillars> = {
  "ai-agents": {
    heading: "Responsible AI that scales with your business",
    cards: [
      {
        title: "Fastest path to value",
        description: "Move from concept to prototype in weeks with proven GenAI development frameworks.",
      },
      {
        title: "Measurable business impact",
        description: "Achieve up to 50% higher productivity and cost savings by integrating AI into workflows with clear, measurable outcomes.",
      },
      {
        title: "Responsible by design",
        description: "Ensure compliance and transparency through GenAI systems built on NIST AI RMF, ISO 27001, and EU AI Act standards.",
      },
      {
        title: "Built-in guardrails",
        description: "Maintain reliability and control with AI Agents designed to follow defined policies, prevent misuse, and ensure outputs remain accurate and compliant.",
      },
    ],
  },
  "intelligent-automation": {
    heading: "Get your 90–day automation roadmap framework",
    cards: [
      {
        title: "Assess process ROI and complexity",
        description: "Evaluate effort, complexity, and return to prioritize automation potential.",
      },
      {
        title: "Identify optimal automation workflows",
        description: "Find processes best suited for AI, RPA, or cognitive agent deployment.",
      },
      {
        title: "Build 90–day automation roadmap",
        description: "*Includes a personalized roadmap outline based on your current processes.",
      },
    ],
  },
  "data-science-predictive-analytics": {
    heading: "Turn data into predictive intelligence with tkxel",
    cards: [
      {
        title: "Rapid insight delivery",
        description: "Deliver fast, decision-ready analytics through sprint-based execution, automated data pipelines, and proven modeling patterns that shorten time to value.",
      },
      {
        title: "Proven business impact",
        description: "Drive measurable results by improving forecasting accuracy, lowering churn, strengthening demand planning, and reducing operational costs through targeted analytical solutions.",
      },
      {
        title: "Transparent and trusted models",
        description: "Ensure model reliability by applying explainability techniques, fairness checks, and continuous monitoring, so every prediction remains auditable and aligned with governance standards.",
      },
      {
        title: "Production ready from day one",
        description: "Avoid analytic \"experiments\" that never scale. Our solutions are engineered with MLOps best practices, drift detection, and continuous optimization so your predictive models run reliably in real-world business environments.",
      },
    ],
  },
  "data-governance-bi": {
    heading: "Why businesses trust us for business intelligence services",
    cards: [
      {
        title: "Governance and BI delivered together, not in silos",
        description: "Your data, pipelines, and dashboards follow a single, unified architecture.",
      },
      {
        title: "Tool-agnostic expertise",
        description: "Snowflake, BigQuery, Synapse, dbt, Airflow, Talend, Collibra, Alation, Power BI, Tableau, Looker — we work across ecosystems.",
      },
      {
        title: "Practical, not theoretical",
        description: "We focus on achievable, phased, KPI-driven improvements — no over-architected frameworks that never get used.",
      },
      {
        title: "Compliance-first mindset",
        description: "Aligned with GDPR, HIPAA, SOC 2, financial-grade audit requirements.",
      },
      {
        title: "Results that matter",
        description: "Faster reporting, consistent metrics, higher data trust, improved decision-making.",
      },
    ],
  },
  "genai-consulting-workshops": {
    heading: "Turn AI into measurable ROI with tkxel",
    cards: [
      {
        title: "Fastest path to value",
        description: "Move from concept to prototype in weeks with proven GenAI development frameworks.",
      },
      {
        title: "Measurable business impact",
        description: "Achieve up to 50% higher productivity and cost savings by integrating AI into workflows with clear, measurable outcomes.",
      },
      {
        title: "Responsible by design",
        description: "Ensure compliance and transparency through GenAI systems built on NIST AI RMF, ISO 27001, and EU AI Act standards.",
      },
      {
        title: "Built-in guardrails",
        description: "Maintain reliability and control with AI agents designed to follow defined policies, prevent misuse, and ensure outputs remain accurate and compliant.",
      },
    ],
  },
  "ai-poc-mvp-development": {
    heading: "Turn AI concepts into results with tkxel",
    cards: [
      {
        title: "Fastest path to value",
        description: "Move from idea to working prototype in weeks with tkxel's proven AI PoC and MVP development frameworks.",
      },
      {
        title: "Drive measurable impact",
        description: "Achieve up to 50% higher productivity and cost savings by aligning every PoC and MVP with clear success metrics such as efficiency gains, performance improvements, and ROI validation.",
      },
      {
        title: "Responsible by design",
        description: "Develop every PoC and MVP with built-in governance and compliance aligned with NIST AI RMF, ISO 27001, and EU AI Act standards to maintain transparency, accountability, and data protection.",
      },
      {
        title: "Built-in guardrails",
        description: "Maintain reliability and control with AI systems designed to follow defined policies, prevent misuse, and ensure outputs remain accurate, safe, and compliant throughout development and deployment.",
      },
    ],
  },
  "data-engineering-integration": {
    heading: "Partner with tkxel to turn data into growth and ROI",
    cards: [
      {
        title: "End-to-end data engineering & integration",
        description: "Manage your entire data journey with one expert partner. From design to deployment, we deliver systems that keep your data connected, secure, and ready for growth.",
      },
      {
        title: "Scalable & future-ready architecture",
        description: "Build a data foundation that grows with your business. Our cloud-native designs support high performance, real-time insights, and seamless integration with analytics and AI tools.",
      },
      {
        title: "Built-in governance & reliability",
        description: "Ensure your data stays accurate and compliant. We follow ISO 27001 and GDPR standards with quality checks and access controls that keep your systems secure and trustworthy.",
      },
      {
        title: "Accelerated delivery, proven ROI",
        description: "Move from planning to performance quickly. Our data solutions unlock cost efficiency, faster insights, and long-term ROI by aligning every implementation with measurable goals.",
      },
    ],
  },
  "technical-feasibility-study": {
    heading: "Why a technical feasibility study matters",
    cards: [
      {
        title: "Avoid costly surprises",
        description: "You uncover incompatibilities, technical limits, architectural flaws, and security risks before they impact your timeline or budget.",
      },
      {
        title: "Choose the right tech stack",
        description: "You get clarity on what technologies match your performance needs, integration complexity, future scalability, and infrastructure realities.",
      },
      {
        title: "Validate assumptions with real data",
        description: "Instead of gut-feeling, you make decisions based on technical evaluation, resource needs, and system behavior.",
      },
      {
        title: "Minimize delivery risk",
        description: "A feasibility study reduces uncertainty by mapping dependencies, constraints, and operational risks early.",
      },
    ],
  },
  "ui-ux-design-workshops": {
    heading: "Why choose tkxel for your UX workshop facilitation",
    cards: [
      {
        title: "Strategic alignment from day one",
        description: "We align design decisions with your business goals, ensuring every feature, flow and interaction contributes to measurable outcomes.",
      },
      {
        title: "Clear roadmaps, zero guesswork",
        description: "You get transparent UX priorities and a structured design roadmap that keeps teams aligned and development moving efficiently.",
      },
      {
        title: "Engineering-ready precision",
        description: "Our deliverables remove ambiguity from user stories to design specifications enabling development teams to build faster with fewer revisions.",
      },
      {
        title: "Scalable design systems",
        description: "We establish scalable design systems and reusable components that help your product evolve smoothly as your business grows.",
      },
    ],
  },
  "innovation-emerging-tech-advisory": {
    heading: "Turn data into predictive intelligence with tkxel",
    cards: [
      {
        title: "Rapid Insight Delivery",
        description: "Deliver fast, decision-ready analytics through sprint-based execution, automated data pipelines, and proven modeling patterns that shorten time to value.",
      },
      {
        title: "Proven Business Impact",
        description: "Drive measurable results by improving forecasting accuracy, lowering churn, strengthening demand planning, and reducing operational costs through targeted analytical solutions.",
      },
      {
        title: "Transparent and Trusted Models",
        description: "Ensure model reliability by applying explainability techniques, fairness checks, and continuous monitoring, so every prediction remains auditable and aligned with governance standards.",
      },
      {
        title: "Production-Ready From Day One",
        description: "Avoid analytic \"experiments\" that never scale. Our solutions are engineered with MLOps best practices, drift detection, and continuous optimization so your predictive models run reliably in real-world business environments.",
      },
    ],
  },
  "software-audit": {
    heading: "What you gain from a software audit from tkxel?",
    cards: [
      {
        title: "Better security posture",
        description: "Stronger protection through vulnerability detection and secure SDLC improvements.",
      },
      {
        title: "Improved software quality",
        description: "Clear fixes for defects, poor design and quality gaps.",
      },
      {
        title: "Lower long-term maintenance cost",
        description: "Reduced technical debt and improved maintainability.",
      },
      {
        title: "Stronger compliance alignment",
        description: "Clear visibility into regulatory or process compliance gaps.",
      },
      {
        title: "Confidence in software reliability",
        description: "Validated architecture, stable performance and predictable behaviour.",
      },
    ],
  },
  "process-optimization": {
    heading: "A structured, evidence-based approach to improving operational performance",
    cards: [
      {
        title: "End-to-end clarity on how work actually flows",
        description: "A complete, ground-truth view of your processes, mapping every step, decision point and handoff to reveal inefficiencies that are invisible day to day.",
      },
      {
        title: "Redesigns that improve throughput and reduce operational friction",
        description: "Data-driven recommendations that simplify work, remove redundant steps and reshape processes for faster, smoother execution across teams.",
      },
      {
        title: "Targeted automation that supports real business needs",
        description: "Identification of automation opportunities—RPA, workflow automation or AI tools—implemented only where they create measurable operational value.",
      },
      {
        title: "Sustainable process governance and continuous improvement",
        description: "Structures, KPIs and operating rhythms that keep processes efficient over time, rather than improving them once and watching them degrade again.",
      },
    ],
  },
  "quality-assurance-testing": {
    heading: "Tangible workshop results that drive better business",
    cards: [
      {
        title: "Faster time to market",
        description: "Robust QA and automated testing significantly accelerate release cycles, enabling faster delivery of software without compromising quality.",
      },
      {
        title: "Lower development & testing costs",
        description: "By catching defects early, reducing rework, and optimizing test effort through automation and managed QA services, overall development and maintenance costs are reduced.",
      },
      {
        title: "Higher software quality and stability",
        description: "Comprehensive QA including functional, performance, security, and regression testing ensures reliable, defect-free software that meets both requirements and user expectations.",
      },
      {
        title: "Better user experience and customer trust",
        description: "Quality-tested applications minimize bugs, performance issues, and crashes leading to improved usability, customer satisfaction, and long-term trust in the product.",
      },
      {
        title: "Scalability and flexibility for future growth",
        description: "With scalable QA frameworks, automated testing, and managed QA teams, software can evolve and scale confidently adapting to new features, increased load, and changing requirements without sacrificing quality.",
      },
    ],
  },
  "application-performance-optimization": {
    heading: "Why engineering teams trust tkxel",
    cards: [
      {
        title: "Full-stack engineering expertise",
        description: "Across applications, databases, infrastructure, and microservices.",
      },
      {
        title: "Engineering-first approach",
        description: "Using structured diagnosis, profiling, and measurable performance metrics.",
      },
      {
        title: "Proven optimization frameworks",
        description: "Delivering long-term optimization, not temporary fixes.",
      },
      {
        title: "Scalable methodology",
        description: "Suitable for SaaS products, enterprise systems, and distributed architectures.",
      },
    ],
  },
  "cloud-strategy-architecture": {
    heading: "Build a future–ready cloud foundation with tkxel",
    cards: [
      {
        title: "Align strategy with business value",
        description: "Tie every architectural decision to your financial goals, operational priorities, and long term outcomes so cloud becomes a driver of measurable business impact.",
      },
      {
        title: "Modernize systems with a future–ready architecture",
        description: "Prepare your applications and data platforms for modernization, improved performance, and AI adoption with a foundation designed to evolve as your business grows.",
      },
      {
        title: "Establish governance and security from day one",
        description: "Implement identity controls, guardrails, compliance standards, and monitoring baselines upfront to ensure predictable, secure, and resilient cloud operations.",
      },
      {
        title: "Control costs with architecture led FinOps",
        description: "Embed cost governance, rightsizing strategies, and usage transparency directly into the architecture to prevent overspending and keep investments predictable.",
      },
    ],
  },
  "infrastructure-modernization": {
    heading: "Why tkxel for infrastructure modernization",
    cards: [
      {
        title: "Proven engineering expertise",
        description: "End-to-end delivery across cloud migration, automation, and DevOps — modernizing systems with speed, precision, and security using well-architected and CAF best practices.",
      },
      {
        title: "Secure & scalable by design",
        description: "We build cloud-ready, compliant infrastructure that scales effortlessly while meeting strict data security and governance standards—aligned with CAF governance and Well-Architected security.",
      },
      {
        title: "Phased, low-disruption approach",
        description: "Modernize without downtime. Our incremental roadmap uses automated migrations and workload patterns aligned with the 7Rs of migration.",
      },
      {
        title: "Cost & performance optimisation",
        description: "Automate to cut overheads, reduce latency, and maximize cloud ROI through right-sized environments and continuous monitoring — guided by well-architected cost optimisation.",
      },
      {
        title: "Future ready foundations",
        description: "Lay the groundwork for AI, ML, and automation adoption with infrastructure that's flexible, resilient, and built to evolve — consistent with CAF modernization principles.",
      },
    ],
  },
  "cloud-cost-optimization": {
    heading: "Optimize your cloud costs with tkxel",
    cards: [
      {
        title: "Efficiency without performance tradeoffs",
        description: "Cut cloud costs by up to 70% without impacting performance or scalability.",
      },
      {
        title: "Visibility across AWS, Azure, and GCP",
        description: "Get clear, data-driven insights into your cloud spend.",
      },
      {
        title: "Built-in cloud cost governance",
        description: "Control budgets, prevent overruns, and monitor with clear spend reports.",
      },
      {
        title: "Certified cloud experts at your service",
        description: "Certified expertise across AWS, Microsoft, and GCP.",
      },
    ],
  },
  "cloud-migration": {
    heading: "Move to the cloud with confidence and real business impact",
    cards: [
      {
        title: "Business first migration planning",
        description: "Plan cloud transitions around real operational needs so teams move smoothly without disruption or downtime.",
      },
      {
        title: "Modernization that delivers ROI",
        description: "Modernize the workloads that matter most to improve performance, cut licensing costs, and prepare your systems for AI and future scale.",
      },
      {
        title: "Strong cloud governance from day one",
        description: "Set up secure landing zones, IAM controls, monitoring baselines, and Infrastructure as Code to give your cloud a foundation built for stability and long-term growth.",
      },
      {
        title: "Cost control built into every stage",
        description: "Apply FinOps practices, rightsizing strategies, and usage visibility from day one to keep cloud spending predictable and aligned with business goals.",
      },
    ],
  },
  "cloud-engineering": {
    heading: "What tkxel’s cloud engineering services makes possible for you",
    cards: [
      {
        title: "Predictable application scaling",
        description: "Applications scale smoothly under changing demand without performance bottlenecks or manual intervention.",
      },
      {
        title: "Reliable, resilient infrastructure",
        description: "Infrastructure is designed to recover quickly from failures while maintaining consistent performance and availability.",
      },
      {
        title: "Automated, auditable operations",
        description: "Day–to–day operations run through automation and standard controls, improving efficiency, traceability, and governance.",
      },
      {
        title: "Future-ready cloud foundation",
        description: "Your cloud platform supports modern product development today while staying adaptable for future growth and new use cases.",
      },
    ],
  },
  "support-managed-cloud-services": {
    heading: "What you achieve with tkxel’s DevOps consulting services",
    cards: [
      {
        title: "Shorter release cycles",
        description: "Move from code commit to production deployment faster with automated pipelines that eliminate manual handoffs and delays.",
      },
      {
        title: "Lower operational overhead",
        description: "Reduce engineering effort spent on repetitive tasks by replacing manual configuration with automated systems and standardized patterns.",
      },
      {
        title: "Fewer production incidents",
        description: "Improve application uptime and stability by identifying deployment risks and errors early through continuous, automated testing.",
      },
      {
        title: "Consistent environments",
        description: "Minimize \"it works on my machine\" issues by treating infrastructure as code, ensuring identical environments across dev, staging, and production.",
      },
    ],
  },
  "multi-cloud-security-compliance": {
    heading: "Why businesses trust tkxel for cybersecurity services",
    cards: [
      {
        title: "Proactive, threat-driven security mindset",
        description: "We focus on discovering and fixing vulnerabilities before adversaries can exploit them, shifting your defense from reactive to proactive.",
      },
      {
        title: "Compliance-first engineering frameworks",
        description: "Every assessment, security design, and remediation roadmap is directly mapped to industry standards like SOC 2, ISO 27001, HIPAA, and GDPR.",
      },
      {
        title: "Practical risk reduction, not theoretical checklists",
        description: "We prioritize vulnerabilities based on their actual exploitability and business impact, so you fix what matters most without wasting resources.",
      },
      {
        title: "Deep full-stack security expertise",
        description: "Our engineers possess extensive experience across application layers, cloud infrastructure, network architectures, and identity systems.",
      },
    ],
  },
};

export const getPillarsBySlug = (slug: string): ValuePillarCard[] => {
  return serviceValuePillarsMap[slug]?.cards || [];
};