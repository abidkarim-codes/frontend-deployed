interface StatCard {
  percentage: string;
  text: string;
  source: string;
  desktopHeight: string;
  logoUrl: string;
}

interface ServiceStatsGroup {
  heading: string;
  cards: StatCard[];
}

export const serviceStatsMap: Record<string, ServiceStatsGroup> = {
  "ai-agents": {
    heading: "The expanding role of AI agents in enterprise",
    cards: [
      {
        percentage: "50%",
        text: "of business decisions will be augmented or automated by AI Agents by 2027.",
        source: "Gartner",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
      {
        percentage: "86%",
        text: "of executives say AI agents will make workflow automation more effective by 2027.",
        source: "IBM",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/ibm.com",
      },
      {
        percentage: "66%",
        text: "of businesses using AI agents report higher productivity, 57% see cost savings, and 54% improve customer experience.",
        source: "PwC",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/pwc.com",
      },
    ],
  },
  "intelligent-automation": {
    heading: "Why most automation efforts fall short",
    cards: [
      {
        percentage: "30%",
        text: "of annual revenue can be eroded by inefficient processes, as employees continue to spend a disproportionate amount of time on repetitive, low-value work.",
        source: "Forbes",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/forbes.com",
      },
      {
        percentage: "80%",
        text: "of businesses still rely on manual processes for critical operations, slowing efficiency and scalability.",
        source: "Pericent Technologies",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/linkedin.com",
      },
      {
        percentage: "40%",
        text: "of automation’s potential value is lost due to fragmented systems and poorly designed operating models.",
        source: "McKinsey",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
    ],
  },
  "machine-learning-solutions": {
    heading: "Global machine learning challenges",
    cards: [
      {
        percentage: "45%",
        text: "of business leaders worry about data bias in ML initiatives",
        source: "IBM",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/ibm.com",
      },
      {
        percentage: "64%",
        text: "of decision-makers say a lack of ML training is slowing adoption of workflows",
        source: "Forrester",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/forrester.com",
      },
      {
        percentage: "60%",
        text: "of ML projects will be abandoned by 2026 without AI-ready data & governance",
        source: "Gartner",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
    ],
  },
  "data-science-predictive-analytics": {
    heading: "The business impact of data-driven decision making",
    cards: [
      {
        percentage: "15-25 %",
        text: "EBITDA uplift reported by businesses using data-driven commercial growth engines in B2B sales.",
        source: "McKinsey",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
      {
        percentage: "2.8x",
        text: "higher likelihood of achieving double-digit year-over-year growth for advanced insights-driven businesses.",
        source: "Forrester",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/forrester.com",
      },
      {
        percentage: "30 %",
        text: "average annual growth rate achieved by data-driven businesses.",
        source: "Accenture",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/accenture.com",
      },
    ],
  },
  "data-governance-bi": {
    heading: "The problem: strong governance turns BI into a reliable decision engine",
    cards: [
      {
        percentage: "26%",
        text: "of companies have mature data governance frameworks",
        source: "Dataversity",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/dataversity.net",
      },
      {
        percentage: "97%",
        text: "of leaders say poor data quality hurts decision-making",
        source: "Gartner",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
      {
        percentage: "80%",
        text: "of analytics time is spent preparing data, not analysing it",
        source: "IDC",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/idc.com",
      },
    ],
  },
  "genai-consulting-workshops": {
    heading: "Do these AI challenges sound familiar?",
    cards: [
      {
        percentage: "70%",
        text: "of AI challenges come from people and process gaps",
        source: "BCG AI Adoption",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/bcg.com",
      },
      {
        percentage: "75%",
        text: "of companies lack the in-house AI expertise they need",
        source: "Generative AI Survey",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/bcg.com",
      },
      {
        percentage: "74%",
        text: "of businesses struggle to achieve and scale value from AI initiatives",
        source: "BCG AI Adoption",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/bcg.com",
      },
    ],
  },
  "ai-poc-mvp-development": {
    heading: "Businesses are unlocking real ROI from AI.",
    cards: [
      {
        percentage: "74%",
        text: "of organizations investing in AI say their initiatives met or exceeded expectations",
        source: "Accenture",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/accenture.com",
      },
      {
        percentage: "3.7x",
        text: "ROI is reported by organizations for every $1 invested in generative AI",
        source: "IDC",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/idc.com",
      },
      {
        percentage: "78%",
        text: "of organizations already use AI in at least one business function",
        source: "McKinsey",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
    ],
  },
  "data-engineering-integration": {
    heading: "Do these data challenges sound familiar?",
    cards: [
      {
        percentage: "70%",
        text: "of companies say managing data is their biggest barrier to scaling AI",
        source: "McKinsey",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
      {
        percentage: "$12.9M",
        text: "is the average annual cost of poor data quality for organizations",
        source: "Gartner",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
      {
        percentage: "81%",
        text: "of IT leaders say data silos hinder digital transformation efforts",
        source: "Salesforce",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/salesforce.com",
      },
    ],
  },
  "discovery-workshops": {
    heading: "Do any of these early-stage problems sound familiar?",
    cards: [
      {
        percentage: "45%",
        text: "of projects exceed budget due to poor initial scoping",
        source: "Pulse of the Profession",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/pmi.org",
      },
      {
        percentage: "70%",
        text: "of digital initiatives fail due to misaligned expectations",
        source: "McKinsey",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
      {
        percentage: "67%",
        text: "of teams say unclear requirements slow down delivery",
        source: "Pulse of the Profession",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/pmi.org",
      },
    ],
  },
  "digital-transformation-consulting": {
    heading: "Why now is the time to prioritize digital transformation",
    cards: [
      {
        percentage: "56%",
        text: "U.S. executives report that ROI from digital transformation has exceeded expectations in efficiency, productivity, and cost cutting.",
        source: "KPMG",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/kpmg.com",
      },
      {
        percentage: "$4T",
        text: "is the projected global investment in digital transformation by 2027 as organizations accelerate modernization.",
        source: "IDC",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/idc.com",
      },
      {
        percentage: "60%",
        text: "higher revenue and 40% higher profit growth are achieved by organizations investing in an advanced digital core.",
        source: "Accenture",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/accenture.com",
      },
    ],
  },
  "technical-feasibility-study": {
    heading: "Global feasibility challenges",
    cards: [
      {
        percentage: "48%",
        text: "of digital initiatives enterprise-wide meet or exceed their business outcome targets.",
        source: "Gartner",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
      {
        percentage: "78%",
        text: "of respondents worry their organisation struggles to keep up with the pace of change",
        source: "KPMG",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/kpmg.com",
      },
      {
        percentage: "62%",
        text: "report their data systems are not configured to fully leverage emerging technologies.",
        source: "Salesforce",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/salesforce.com",
      },
    ],
  },
  "software-audit": {
    heading: "Are hidden risks or vulnerabilities slowing down your software?",
    cards: [
      {
        percentage: "55%",
        text: "of security breaches originate from application-layer flaws and outdated code.",
        source: "Verizon Data Breach",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/verizon.com",
      },
      {
        percentage: "76%",
        text: "of organizations discover critical issues during independent software audits.",
        source: "Synopsys",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/synopsys.com",
      },
      {
        percentage: "60%",
        text: "of engineering teams struggle with technical debt that impacts reliability and compliance.",
        source: "Gartner",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
    ],
  },
  "cloud-strategy-architecture": {
    heading: "Struggling with these cloud strategy and architecture gaps?",
    cards: [
      {
        percentage: "53%",
        text: "of organizations find cloud compliance too difficult to manage.",
        source: "IBM",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/ibm.com",
      },
      {
        percentage: "95%",
        text: "of organizations cite a lack of cloud talent and capabilities as a major roadblock.",
        source: "McKinsey",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
      {
        percentage: "63%",
        text: "of organizations lack a formal strategy to align cloud and AI initiatives with measurable business outcomes.",
        source: "PwC",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/pwc.com",
      },
    ],
  },
  "cloud-cost-optimization": {
    heading: "Are you facing any of these challenges too?",
    cards: [
      {
        percentage: "30%",
        text: "of cloud resources are wasted by companies",
        source: "McKinsey",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
      {
        percentage: "84%",
        text: "of businesses say cloud spend management is their #1 challenge",
        source: "Flexera",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/flexera.com",
      },
      {
        percentage: "69%",
        text: "of C-suite leaders report budget overruns in their cloud spending",
        source: "Gartner",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/gartner.com",
      },
    ],
  },
  "cloud-migration": {
    heading: "Do these cloud migration challenges sound familiar?",
    cards: [
      {
        percentage: "53%",
        text: "of organizations find cloud compliance too difficult to manage.",
        source: "IBM",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/ibm.com",
      },
      {
        percentage: "95 %",
        text: "of organizations cite a lack of cloud talent and capabilities as a major roadblock",
        source: "McKinsey",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
      {
        percentage: "75 %",
        text: "of cloud migrations run over budget, and 38% miss their timelines.",
        source: "McKinsey",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/mckinsey.com",
      },
    ],
  },
  "support-managed-cloud-services": {
    heading: "Why managed cloud support matters",
    cards: [
      {
        percentage: "32%",
        text: "of cloud spend is wasted due to misconfiguration or idle resources",
        source: "Flexera",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/flexera.com",
      },
      {
        percentage: "70%",
        text: "of change and configuration errors are caused by downtime",
        source: "Uptime Institute",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/uptimeinstitute.com",
      },
      {
        percentage: "56%",
        text: "of organisations experienced at least one cloud outage last year",
        source: "Uptime Institute",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/uptimeinstitute.com",
      },
    ],
  },
  "multi-cloud-security-compliance": {
    heading: "Why managed cloud support matters",
    cards: [
      {
        percentage: "32%",
        text: "of cloud spend is wasted due to misconfiguration or idle resources",
        source: "Flexera",
        desktopHeight: "240px",
        logoUrl: "https://logo.clearbit.com/flexera.com",
      },
      {
        percentage: "70%",
        text: "of change and configuration errors are caused by downtime",
        source: "Uptime Institute",
        desktopHeight: "320px",
        logoUrl: "https://logo.clearbit.com/uptimeinstitute.com",
      },
      {
        percentage: "56%",
        text: "of organisations experienced at least one cloud outage last year",
        source: "Uptime Institute",
        desktopHeight: "280px",
        logoUrl: "https://logo.clearbit.com/uptimeinstitute.com",
      },
    ],
  },
  
};


export const getStatsBySlug = (slug: string): StatCard[] => {
  return serviceStatsMap[slug]?.cards || [];
};

export interface ServiceStatsCard2 {
  text: string;
  source: string;
  percentage?: string;      // Optional since the image data doesn't use stats
  desktopHeight?: string;   // Balances layout heights across cards
  logoUrl?: string;         // Optional branding asset
}

export interface ServiceStatsGroup2 {
  heading: string;
  cards: ServiceStatsCard2[];
}

export const serviceStatsMap2: Record<string, ServiceStatsGroup2> = {
  "mlops-ai-infrastructure": {
    heading: "Why machine learning models struggle to reach production",
    cards: [
      {
        text: "Fragile infrastructure and inconsistent data pipelines make it difficult to move models from testing to reliable deployment.",
        source: "Fragile infrastructure blocks production readiness",
        desktopHeight: "240px",
      },
      {
        text: "Handoffs between data science, engineering, and operations often break reproducibility and delay impact.",
        source: "Broken handoffs slow time to value",
        desktopHeight: "320px",
      },
      {
        text: "Without continuous monitoring and retraining, models decay over time and increase operational risk.",
        source: "Model performance degrades without lifecycle management",
        desktopHeight: "280px",
      },
      {
        text: "Cloud and on-prem architectures built hastily become expensive, brittle, and difficult to scale.",
        source: "Poorly planned architectures drive cost and complexity",
        desktopHeight: "240px",
      },
    ],
  },
  "product-strategy": {
    heading: "Why product strategy matters",
    cards: [
      {
        text: "Teams move in different directions without a common understanding of the product’s purpose, priorities, or success criteria.",
        source: "No shared product vision",
        desktopHeight: "240px",
      },
      {
        text: "Engineering, design, and business teams prioritize differently, creating friction, rework, and inconsistent outcomes.",
        source: "Fragmented decision-making",
        desktopHeight: "320px",
      },
      {
        text: "Features are launched without clear metrics, ownership, or validation, leading to weak product–market fit and poor retention.",
        source: "Shipping without impact",
        desktopHeight: "280px",
      },
      {
        text: "Growth and iteration happen without a disciplined approach, making it difficult to improve customer journeys or sustain momentum.",
        source: "Scaling without structure",
        desktopHeight: "240px",
      },
    ],
  },
  "ui-ux-design-workshops": {
    heading: "What holds your product team back?",
    cards: [
      {
        text: "Different priorities cause rework and delays. Early alignment reduces friction.",
        source: "Misaligned Stakeholders",
        desktopHeight: "240px",
      },
      {
        text: "Without clear direction, teams get stuck in cycles of changes that stretch timelines and resources.",
        source: "Endless revisions",
        desktopHeight: "320px",
      },
      {
        text: "Skipping discovery creates unclear requirements and leads to avoidable rework later.",
        source: "High risk of costly mistakes",
        desktopHeight: "280px",
      },
    ],
  },
  "innovation-emerging-tech-advisory": {
  heading: "Why emerging tech advisory matters",
  cards: [
    {
      text: "AI and emerging tech move faster than internal teams can track, creating gaps in understanding, adoption and long-term planning.",
      source: "AI evolves faster than teams",
      desktopHeight: "240px",
    },
    {
      text: "Vendors oversell and platforms overpromise, making it hard for leaders to separate marketing hype from real capability.",
      source: "Platforms overpromise value",
      desktopHeight: "240px",
    },
    {
      text: "Experimentation happens without guardrails or ROI clarity, leading to scattered pilots and wasted effort across teams.",
      source: "Experiments lack guardrails",
      desktopHeight: "240px",
    },
    {
      text: "Investment decisions become reactive instead of strategic, leaving organizations chasing trends rather than building advantage.",
      source: "Reactive tech investment",
      desktopHeight: "240px",
    },
  ],
},
"process-optimization": {
  heading: "Are these process issues slowing down your organization?",
  cards: [
    {
      text: "Different departments follow their own versions of the “same process,” creating delays, rework and misaligned expectations.",
      source: "Teams use inconsistent workflows",
      desktopHeight: "240px",
    },
    {
      text: "Repetitive data entry, routine checks and manual routing create bottlenecks that automation could easily eliminate.",
      source: "Manual tasks consume valuable time",
      desktopHeight: "240px",
    },
    {
      text: "Information gets lost between teams, causing duplicated effort, poor visibility and preventable errors.",
      source: "Handoffs break and responsibilities blur",
      desktopHeight: "240px",
    },
    {
      text: "Slow response times and unpredictable outcomes stem from broken or outdated internal processes.",
      source: "Inconsistent customer or stakeholder experience",
      desktopHeight: "240px",
    },
  ],
},
"quality-assurance-testing": {
  heading: "Are quality gaps putting your releases at risk?",
  cards: [
    {
      text: "End-to-end testing across distributed architectures is one of the top challenges for QA teams today.",
      source: "Rising complexity in testing integrated systems",
      desktopHeight: "240px",
    },
    {
      text: "Many organizations lack automation maturity, making regression testing slow, manual, and error-prone.",
      source: "Automation gaps slow down release cycles",
      desktopHeight: "240px",
    },
    {
      text: "Bugs found after release can cost up to 100x more to fix than defects caught early in QA.",
      source: "Late-stage defects dramatically increase costs",
      desktopHeight: "240px",
    },
  ],
},
"ux-audit": {
  heading: "Are these UX challenges slowing your growth?",
  cards: [
    {
      text: "Parts of your product feel disconnected, follow different patterns, or create friction in the user journey. These inconsistencies slow users down and limit engagement.",
      source: "Inconsistent and fragmented experiences",
      desktopHeight: "240px",
    },
    {
      text: "Users are not interacting with key features, journeys feel unclear, and high bounce rates show that visitors exit before taking meaningful action.",
      source: "Low engagement and high drop-off",
      desktopHeight: "240px",
    },
    {
      text: "Competitors continue to improve their experiences while your team lacks the time or resources for deep testing, structured evaluation, or ongoing UX improvements.",
      source: "Competitive pressure and limited capacity",
      desktopHeight: "240px",
    },
  ],
},
"application-performance-optimization": {
  heading: "The hidden bottlenecks slowing you down",
  cards: [
    {
      text: "When traffic spikes, unoptimized endpoints and heavy server-side operations cause slow response times and degrade user experience.",
      source: "Slow page loads & API latency",
      desktopHeight: "240px",
    },
    {
      text: "Inefficient code paths, blocking operations, or unbalanced workloads create inconsistent performance that's hard for teams to diagnose.",
      source: "Unpredictable performance lags",
      desktopHeight: "240px",
    },
    {
      text: "Long-running queries, inefficient indexing, locking, and connection saturation lead to application-wide slowdowns and timeouts.",
      source: "Database constraints & query bottlenecks",
      desktopHeight: "240px",
    },
    {
      text: "Infrastructure spend keeps increasing, yet performance plateaus—often due to over-provisioning or poor resource utilization.",
      source: "Rising cloud costs without proportional gains",
      desktopHeight: "240px",
    },
  ],
},
"infrastructure-modernization": {
  heading: "Modernization isn’t optional — it’s foundational",
  cards: [
    {
      text: "Outdated systems limit flexibility and make it difficult to adopt new technologies like AI, automation, and cloud-native applications.",
      source: "Legacy infrastructure slows innovation",
      desktopHeight: "240px",
    },
    {
      text: "Older systems demand constant patching, higher energy use, and specialized maintenance — all while delivering diminishing returns.",
      source: "Rising cost, falling value",
      desktopHeight: "240px",
    },
    {
      text: "Legacy platforms often lack modern controls and make it hard to meet today's data protection and regulatory standards, increasing the risk of breaches and compliance failures.",
      source: "Growing security and compliance risk",
      desktopHeight: "240px",
    },
    {
      text: "Years of incremental upgrades leave most organizations managing a tangle of servers, virtual machines, and cloud services.",
      source: "Fragmented environments, compounded complexity",
      desktopHeight: "240px",
    },
  ],
},
"cloudops-devops": {
  heading: "Why CloudOps & DevOps matter: speed, stability, and predictable operations",
  cards: [
    {
      text: "Inconsistent or manual CI/CD pipelines delay releases, slowing time-to-market and innovation.",
      source: "Slow releases & deployments",
      desktopHeight: "240px",
    },
    {
      text: "Cloud spending escalates unchecked, with no clear visibility into usage or waste.",
      source: "Rising cloud costs",
      desktopHeight: "240px",
    },
    {
      text: "Configuration drift and weak environments lead to outages and production incidents.",
      source: "Fragile production environments",
      desktopHeight: "240px",
    },
    {
      text: "Poor monitoring and logging hinder incident response, performance insights, and troubleshooting.",
      source: "Limited observability",
      desktopHeight: "240px",
    },
  ],
},
"cloud-engineering": {
  heading: "Why cloud engineering matters — scalability, cost efficiency, and resilience",
  cards: [
    {
      text: "Cloud engineering enables systems to scale up or down based on real demand, so growth, seasonal spikes, and new initiatives are supported without infrastructure bottlenecks or overprovisioning.",
      source: "Scales with your business needs",
      desktopHeight: "240px",
    },
    {
      text: "Well-architected cloud environments reduce waste by aligning compute, storage, and services with actual usage, improving cost control while maintaining performance and reliability.",
      source: "Optimizes infrastructure costs",
      desktopHeight: "240px",
    },
    {
      text: "Cloud-native design distributes workloads across regions and services, minimizing single points of failure and ensuring consistent availability even during outages or demand surges.",
      source: "Improves system reliability and uptime",
      desktopHeight: "240px",
    },
    {
      text: "Modern cloud engineering accelerates deployment cycles through automation, DevOps practices, and managed services, allowing teams to release updates faster and respond quickly to change.",
      source: "Enables faster innovation and delivery",
      desktopHeight: "240px",
    },
  ],
},

};


export const getStatsBySlug2 = (slug: string): ServiceStatsGroup2 | null => {
    console.log("getStatsBySlug2 called with slug:", slug);
  return serviceStatsMap2[slug] || null;
};
export const getStatsGroupBySlug2 = (slug: string): ServiceStatsGroup2 | null => {
  return serviceStatsMap2[slug] || null;
};