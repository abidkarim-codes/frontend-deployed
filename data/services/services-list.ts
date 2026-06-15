export interface SubServiceCard {
  tag: string;         // e.g., "AI AGENTS"
  title: string;       // e.g., "Custom AI agent development"
  description: string; // Added for the expanded variant seen in Screenshot 2026-06-04 at 7.25.50 AM.jpg
}

export interface ServiceCategoryGroup {
  categoryHeading: string;
  services: SubServiceCard[];
}

export const serviceCategoryMap: Record<string, ServiceCategoryGroup> = {
  "ai-agents": {
    categoryHeading: "Our agentic AI services",
    services: [
      {
        tag: "AI AGENTS",
        title: "Custom AI agent development",
        description: "We design and deliver tailored AI agents built around your unique data, workflows, and objectives. From concept to deployment, we ensure seamless integration with your business ecosystem.",
      },
      {
        tag: "AI AGENTS",
        title: "Workflow automation solutions",
        description: "Maximize your operational efficiency by replacing fragmented manual processes with cohesive, self-healing automated workflows that adapt instantly to variable corporate operational changes.",
      },
      {
        tag: "AI AGENTS",
        title: "Multi-agent system architecture",
        description: "Deploy robust clusters of specialized AI agents built to collaborate securely, share contextual data boundaries, and solve complex operational challenges with zero human oversight.",
      },
      {
        tag: "AI AGENTS",
        title: "AI transformation consulting",
        description: "Partner with seasoned advisors to isolate the highest-ROI entry points for agentic technology across your product suites, keeping compliance and scalability central to your roadmap.",
      },
    ],
  },
  "intelligent-automation": {
    categoryHeading: "Transform operations with intelligent , AI-powered automation",
    services: [
      {
        tag: "CONSULTING & STRATEGY",
        title: "Automation assessment & roadmapping",
        description: "We evaluate your current technical architecture and operational bottlenecks to build a prioritized, step-by-step roadmap for deploying scalable AI and automation solutions.",
      },
      {
        tag: "CONSULTING & STRATEGY",
        title: "Process discovery & value modeling",
        description: "Identify high-ROI processes within your business using data-driven analysis, projecting clear cost-benefit metrics and efficiency gains before any code is written.",
      },
      {
        tag: "CONSULTING & STRATEGY",
        title: "Intelligent automation strategy",
        description: "Align your overarching business objectives with cutting-edge intelligent automation frameworks, ensuring cross-departmental adoption and continuous system optimization.",
      },
      {
        tag: "CONSULTING & STRATEGY",
        title: "Automation governance & compliance",
        description: "Establish robust risk management frameworks, data privacy boundaries, and organizational guardrails to ensure your automated systems remain secure and fully compliant.",
      },
    ],
  },
  "machine-learning-solutions": {
    categoryHeading: "Machine learning services we offer",
    services: [
      {
        tag: "MACHINE LEARNING",
        title: "ML strategy & consulting",
        description: "We work alongside your leadership team to evaluate technical feasibility, identify predictive bottlenecks, and establish high-impact ML strategies that align with your core product roadmap.",
      },
      {
        tag: "MACHINE LEARNING",
        title: "Data engineering & feature engineering",
        description: "Our team designs robust data pipelines to ingest, clean, and enrich your raw enterprise datasets, transforming them into high-signal training features built optimized for predictive performance.",
      },
      {
        tag: "MACHINE LEARNING",
        title: "Model development & training",
        description: "We build, train, and fine-tune custom state-of-the-art machine learning models tailored specifically around your proprietary workflows, data history, and corporate objectives.",
      },
      {
        tag: "MACHINE LEARNING",
        title: "Model deployment & MLOps",
        description: "Transition your theoretical models into scalable, production-grade applications with zero-downtime integration pipelines, real-time logging, and proactive drift detection monitors.",
      },
    ],
  },
  "data-science-predictive-analytics": {
    categoryHeading: "Data science & predictive analytics solutions that drive business foresight",
    services: [
      {
        tag: "DATA SCIENCE & PREDICTIVE ANALYTICS",
        title: "Predictive modeling & forecasting",
        description: "We leverage advanced statistical algorithms and historical trends to forecast future demand, market shifts, and operational metrics with high precision, helping you make proactive decisions.",
      },
      {
        tag: "DATA SCIENCE & PREDICTIVE ANALYTICS",
        title: "Customer & behavioral analytics",
        description: "Unlock deep insights into customer journeys, purchasing habits, and retention patterns to dramatically improve lifetime value, optimize experiences, and minimize churn.",
      },
      {
        tag: "DATA SCIENCE & PREDICTIVE ANALYTICS",
        title: "Risk scoring & fraud detection",
        description: "Deploy real-time anomaly detection models and risk evaluation engines designed to identify suspicious patterns, mitigate financial risks, and protect transactional integrity.",
      },
      {
        tag: "DATA SCIENCE & PREDICTIVE ANALYTICS",
        title: "Recommendation engines & personalization",
        description: "Build custom collaborative and content-based recommendation systems that deliver hyper-personalized product, content, or service suggestions to users in real time.",
      },
    ],
  },
  "data-governance-bi": {
    categoryHeading: "Our comprehensive services for your business growth",
    services: [
      {
        tag: "DATA GOVERNANCE & BUSINESS INTELLIGENCE",
        title: "Govern",
        description: "Establish strict data compliance, clear ownership frameworks, and security guardrails across your enterprise to ensure your organizational data assets remain clean, verified, and protected.",
      },
      {
        tag: "DATA GOVERNANCE & BUSINESS INTELLIGENCE",
        title: "Organize",
        description: "Structure and catalog fragmented, multi-source data silos into centralized repositories, transforming raw datasets into orderly, accessible pipelines optimized for real-time operations.",
      },
      {
        tag: "DATA GOVERNANCE & BUSINESS INTELLIGENCE",
        title: "Build",
        description: "Engineer custom, scalable business intelligence platforms and automated data warehousing solutions that reliably process heavy enterprise information workloads without performance degradation.",
      },
      {
        tag: "DATA GOVERNANCE & BUSINESS INTELLIGENCE",
        title: "Analyze",
        description: "Convert institutional metrics into actionable intelligence with interactive dashboard tracking, predictive performance trends, and transparent visual reporting suites.",
      },
    ],
  },
  "genai-consulting-workshops": {
    categoryHeading: "Unlock AI value with expert–led consulting",
    services: [
      {
        tag: "CONSULTING & WORKSHOP",
        title: "AI workshop",
        description: "An interactive, collaborative session designed to align your executive team on AI capabilities, discover impactful use cases, and outline practical implementation approaches tailored to your industry.",
      },
      {
        tag: "CONSULTING & WORKSHOP",
        title: "AI strategy & readiness assessment",
        description: "We deep dive into your infrastructure, data architecture, and team capabilities to evaluate your organizational technical readiness and architect a long-term AI strategy.",
      },
      {
        tag: "CONSULTING & WORKSHOP",
        title: "Use case discovery & ROI modeling",
        description: "Identify and prioritize high-value automation opportunities across your workflows, backed by transparent financial forecasts and projected efficiency metrics before you invest.",
      },
      {
        tag: "CONSULTING & WORKSHOP",
        title: "Governance & responsible AI",
        description: "Establish robust organizational frameworks, safety protocols, and data compliance guardrails to ensure your AI implementations remain ethical, safe, and fully auditable.",
      },
    ],
  },
  "ai-poc-mvp-development": {
    categoryHeading: "Validate. Build. Scale.",
    services: [
      {
        tag: "SECURE SOFTWARE",
        title: "AI Agents",
        description: "Deploy robust, specialized autonomous agents engineered to handle complex operations, manage contextual data streams, and streamline multi-step corporate workflows securely.",
      },
      {
        tag: "UNCOVER WEAKNESSES",
        title: "AI use case discovery & feasibility assessment",
        description: "Analyze your internal infrastructure and processes to identify high-ROI automation opportunities, assessing engineering risks and data readiness before committing resources.",
      },
      {
        tag: "SECURE SOFTWARE",
        title: "AI PoC development",
        description: "Rapidly prototype a functional proof-of-concept to validate core machine learning behaviors, technical performance, and functional workflows in a sandboxed testing environment.",
      },
      {
        tag: "ENSURE COMPLIANCE",
        title: "AI MVP development",
        description: "Transform your validated prototypes into a robust, production-ready Minimum Viable Product built with stable architecture, scalable data channels, and clear user controls.",
      },
    ],
  },
  "mlops-ai-infrastructure": {
    categoryHeading: "Operationalize AI through robust infrastructure",
    services: [
      {
        tag: "CONSULTING & STRATEGY",
        title: "MLOps readiness assessment",
        description: "Evaluate your current infrastructure engineering pipelines, tooling, and operational gaps to create a customized blueprint for production-grade machine learning model deployment.",
      },
      {
        tag: "CONSULTING & STRATEGY",
        title: "Architecture & infrastructure design",
        description: "Architect secure, scalable, and highly available cloud foundations specifically tailored to handle compute-intensive AI workloads and highly responsive model serving platforms.",
      },
      {
        tag: "CONSULTING & STRATEGY",
        title: "MLOps strategy & governance framework",
        description: "Establish robust automation guidelines, audit trails, and data versioning guardrails to maintain operational safety, regulatory compliance, and model lineage.",
      },
      {
        tag: "CONSULTING & STRATEGY",
        title: "Cost & performance optimization",
        description: "Profile and eliminate systemic operational inefficiencies across your machine learning compute clusters, significantly reducing training overhead and ongoing infrastructure spend.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.23.49 AM.png
  "data-engineering-integration": {
    categoryHeading: "End-to-end data solutions built for scale",
    services: [
      {
        tag: "Data Engineering & Integration",
        title: "Data ingestion & pipeline development",
        description: "Build robust, low-latency data pipelines that reliably extract, ingest, and process high-volume information from disparate enterprise sources with flawless error handling.",
      },
      {
        tag: "Data Engineering & Integration",
        title: "Data architecture & storage design",
        description: "Design and implement highly optimized data lakehouses, warehouses, and storage foundations capable of supporting ultra-fast querying and long-term historical data persistence.",
      },
      {
        tag: "Data Engineering & Integration",
        title: "System & application integration",
        description: "Connect your core data infrastructure seamlessly with downstream enterprise tools, business intelligence platforms, and operational web systems via secure custom APIs.",
      },
      {
        tag: "Data Engineering & Integration",
        title: "Data modeling & transformation",
        description: "Structure complex, unorganized datasets into clean, reliable data models optimized for rapid real-time analysis, enterprise reporting, and advanced predictive analytics.",
      },
    ],
  },
  "discovery-workshops": {
    categoryHeading: "What our discovery workshops include",
    services: [
      {
        tag: "DISCOVERY WORKSHOP",
        title: "Consulting & strategy",
        description: "Collaborate with senior consultants to evaluate your existing system bottlenecks, clarify operational high-level goals, and architect a realistic timeline for technological deployment.",
      },
      {
        tag: "DISCOVERY WORKSHOP",
        title: "Requirements & analysis",
        description: "Translate high-level product initiatives into precise engineering criteria, technical boundary conditions, and meticulously documented user-story structures.",
      },
      {
        tag: "DISCOVERY WORKSHOP",
        title: "Design & validation",
        description: "Create rapid wireframe prototypes and user journey flows to stress-test usability, gathering functional validation from stakeholder feedback cycles before writing core logic.",
      },
      {
        tag: "DISCOVERY WORKSHOP",
        title: "Roadmapping & scoping",
        description: "Produce definitive development milestones, budget distributions, and release plans that establish clarity and predictable project delivery schedules.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.30.02 AM.png
  "product-strategy": {
    categoryHeading: "tkxel’s digital product strategy capabilities",
    services: [
      {
        tag: "PRODUCT STRATEGY",
        title: "Product vision & strategic alignment",
        description: "Define a clear north-star vision for your application that matches long-term business initiatives, uniting stakeholder definitions into an actionable product trajectory.",
      },
      {
        tag: "PRODUCT STRATEGY",
        title: "Market analysis & opportunity assessment",
        description: "Examine competitor spaces, alternative solutions, and emerging technical shifts to uncover unaddressed gaps and high-value revenue streams for your digital platform.",
      },
      {
        tag: "PRODUCT STRATEGY",
        title: "Product-market fit evaluation",
        description: "Utilize real-world data points and user behavioral profiling to refine features, maximizing early software engagement metrics and continuous retention.",
      },
      {
        tag: "PRODUCT STRATEGY",
        title: "Customer journey mapping",
        description: "Map exact user friction points and behavioral transitions across your software, designing natural layout loops that accelerate goal completion rates.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.31.25 AM.png
  "digital-transformation-consulting": {
    categoryHeading: "Full spectrum transformation from strategy to execution",
    services: [
      {
        tag: "DIGITAL SERVICES",
        title: "Application Development",
        description: "Build secure, highly optimized cloud-native web and mobile systems tailored to execute seamlessly under intensive enterprise usage workloads.",
      },
      {
        tag: "DIGITAL SERVICES",
        title: "Cloud Engineering",
        description: "Migrate legacy infrastructure over to flexible, multi-region cloud configurations built with automated scaling scripts and ironclad network perimeter defenses.",
      },
      {
        tag: "DIGITAL SERVICES",
        title: "Data Science",
        description: "Extract hidden operational signals using statistical modeling and real-time processing tracks, turning raw datastores into reliable business decisions.",
      },
      {
        tag: "DIGITAL SERVICES",
        title: "Cybersecurity Solutions",
        description: "Incorporate end-to-end vulnerability testing, active threat mitigation architectures, and strict compliance controls to safeguard critical corporate assets.",
      },
    ],
  },
  "technical-feasibility-study": {
    categoryHeading: "Feasibility study services for complex projects",
    services: [
      {
        tag: "FEASIBILITY STUDY SERVICES",
        title: "Requirements & scope analysis",
        description: "We dissect complex enterprise objectives into crystal-clear milestone definitions, verifying explicit project scopes and functional boundaries before engineering investments begin.",
      },
      {
        tag: "FEASIBILITY STUDY SERVICES",
        title: "Technology stack & architecture evaluation",
        description: "Analyze alternative software frameworks, database structures, and platform performance parameters to select the most reliable technical foundation for your custom product.",
      },
      {
        tag: "FEASIBILITY STUDY SERVICES",
        title: "System compatibility & integration assessment",
        description: "Examine legacy applications and third-party data pipelines to uncover potential latency issues, dependencies, and payload synchronization challenges early in the process.",
      },
      {
        tag: "FEASIBILITY STUDY SERVICES",
        title: "Resource estimation & timeline profiling",
        description: "Deliver a definitive breakdown of human capital allocations, infrastructure requirements, and clear critical-path scheduling to remove systemic delivery risks.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.37.12 AM.png
  "ui-ux-design-workshops": {
    categoryHeading: "End-to-end design workshops services",
    services: [
      {
        tag: "UI/UX DESIGN WORKSHOP",
        title: "Discovery workshop",
        description: "An interactive, deep-dive session focused on unpacking user personas, mapping high-level system requirements, and aligning diverse business units on product success metrics.",
      },
      {
        tag: "UI/UX DESIGN WORKSHOP",
        title: "UX strategy workshop",
        description: "Translate core stakeholder objectives into intuitive layout loops, prioritizing interface functionality, user information access models, and continuous app engagement goals.",
      },
      {
        tag: "UI/UX DESIGN WORKSHOP",
        title: "UI concepting workshop",
        description: "Collaborative structural mapping covering core app states, design system guidelines, color tokens, and visual layout prototypes built around modern corporate brand identity.",
      },
      {
        tag: "UI/UX DESIGN WORKSHOP",
        title: "Feature mapping & scoping workshop",
        description: "Isolate complex application features into logical, bite-sized components, mapping explicit release dependencies to create an optimal product launch timeline.",
      },
    ],
  },

  "innovation-emerging-tech-advisory": {
    categoryHeading: "Our advisory capabilities",
    services: [
      {
        tag: "INNOVATION & EMERGING TECH ADVISORY",
        title: "Technology scouting & opportunity assessment",
        description: "We continuously scan the global R&D landscape to isolate high-yield technological shifts, identifying exactly how new tech integrations can widen your market lead.",
      },
      {
        tag: "INNOVATION & EMERGING TECH ADVISORY",
        title: "Innovation strategy & roadmapping",
        description: "Develop a practical roadmap grounded in business value, customer needs and operational reality.",
      },
      {
        tag: "INNOVATION & EMERGING TECH ADVISORY",
        title: "AI & emerging tech readiness assessment",
        description: "Evaluate internal engineering processes, data storage compliance profiles, and software architectures to certify your business is structurally ready to deploy machine learning pipelines.",
      },
      {
        tag: "INNOVATION & EMERGING TECH ADVISORY",
        title: "Technical due diligence & compliance",
        description: "Conduct rigorous architectural audits and threat-modeling assessments to verify your software assets meet global modern enterprise regulatory, performance, and stability standards.",
      },
    ],
  },
  "software-audit": {
    categoryHeading: "Software audit services we offer",
    services: [
      {
        tag: "CODE QUALITY REVIEW",
        title: "Code quality & source code analysis",
        description: "Perform comprehensive static and dynamic code reviews to eliminate technical debt, enforce engineering best practices, and improve long-term code maintainability.",
      },
      {
        tag: "SECURITY AUDIT",
        title: "Security & vulnerability assessment (SAST)",
        description: "Integrate automated Static Application Security Testing into your delivery pipelines to identify security flaws, dependency vulnerabilities, and compliance gaps early.",
      },
      {
        tag: "ARCHITECTURE & PERFORMANCE",
        title: "Architecture, performance & scalability",
        description: "Evaluate system topology and infrastructure bottlenecks to optimize query performance, maximize resource utilization, and guarantee seamless scaling under high traffic workloads.",
      },
      {
        tag: "SDLC / PROCESSES",
        title: "Process, SDLC & practices audit",
        description: "Audit your end-to-end software development lifecycle workflows to remove delivery friction, boost team velocity, and introduce reliable continuous deployment safety gates.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.43.41 AM.png
  "process-optimization": {
    categoryHeading: "Process optimization services we provide",
    services: [
      {
        tag: "PROCESS MAPPING & ANALYSIS",
        title: "Process mapping & analysis",
        description: "Graphically document your operational workflows to identify redundant task loops, systemic resource constraints, and data handoff vulnerabilities across business departments.",
      },
      {
        tag: "PROCESS REDESIGN",
        title: "Process redesign & re-engineering",
        description: "Re-architect broken or legacy corporate procedures from scratch, replacing slow, manual efforts with highly efficient digital-first alternatives.",
      },
      {
        tag: "LEAN / SIX SIGMA",
        title: "Lean / six sigma improvement",
        description: "Apply data-driven statistical methodologies to minimize operational variance, eliminate system waste, and establish repeatable, premium quality baselines.",
      },
      {
        tag: "PROCESS AUTOMATION",
        title: "Automation & enablement",
        description: "Implement custom RPA and intelligent software scripts to seamlessly run your most time-consuming back-office tasks, freeing up critical engineering resources.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.44.04 AM.png
  "quality-assurance-testing": {
    categoryHeading: "End-to-end design workshops services",
    services: [
      {
        tag: "QUALITY ASSURANCE & CONTINUOUS DELIVERY",
        title: "QA consulting & strategy",
        description: "Design comprehensive, end-to-end testing frameworks and automation blueprints specifically tailored to match your product scale and target release velocity.",
      },
      {
        tag: "QUALITY ASSURANCE & CONTINUOUS DELIVERY",
        title: "Functional testing",
        description: "Execute meticulous regression, black-box, and user-story verification cycles to confirm every layout element, button state, and system feature runs perfectly as designed.",
      },
      {
        tag: "QUALITY ASSURANCE & CONTINUOUS DELIVERY",
        title: "Performance & load testing",
        description: "Stress-test application stability under intensive virtual traffic loads to uncover runtime server memory leaks, api failures, and system response latency spikes.",
      },
      {
        tag: "QUALITY ASSURANCE & CONTINUOUS DELIVERY",
        title: "Security & penetration testing",
        description: "Conduct deep simulated security threats and system penetration testing to evaluate infrastructure defense posture and secure vulnerabilities against malicious attacks.",
      },
    ],
  },
  "ux-audit": {
    categoryHeading: "UX audit services we offer",
    services: [
      {
        tag: "UX AUDIT",
        title: "User experience audit",
        description: "Conduct a comprehensive review of your digital product's end-to-end user journeys, identifying behavioral friction points and structural drop-off zones to improve conversions.",
      },
      {
        tag: "UX AUDIT",
        title: "Interface & design review",
        description: "Evaluate your visual interfaces against standard design principles, typographic hierarchies, and layout consistency rules to elevate overall brand polish and aesthetics.",
      },
      {
        tag: "UX AUDIT",
        title: "Usability & interaction testing",
        description: "Stress-test interactive components, navigation models, and operational loops to ensure users can complete critical platform tasks with minimal cognitive load.",
      },
      {
        tag: "UX AUDIT",
        title: "Mobile & web accessibility assessment",
        description: "Audit your responsive layouts and frontend components against global WCAG standards, ensuring complete digital compliance and seamless accessibility for all demographics.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 8.49.19 AM.png
  "application-performance-optimization": {
    categoryHeading: "End-to-end performance engineering",
    services: [
      {
        tag: "APPLICATION PERFORMANCE OPTIMIZATION",
        title: "Comprehensive system assessment",
        description: "Deep dive into your entire technical stack to benchmark baseline resource runtimes, trace system execution blocks, and pinpoint operational architecture constraints.",
      },
      {
        tag: "APPLICATION PERFORMANCE OPTIMIZATION",
        title: "Application performance optimization",
        description: "Refactor backend computation logic, optimize code compilation routines, and clean up asset dependencies to drastically accelerate server-side processing metrics.",
      },
      {
        tag: "APPLICATION PERFORMANCE OPTIMIZATION",
        title: "Database performance optimization",
        description: "Audit complex database clusters, rewrite inefficient query joins, configure strategic indexes, and tune data caching layers to eliminate retrieval delays.",
      },
      {
        tag: "APPLICATION PERFORMANCE OPTIMIZATION",
        title: "Infrastructure & architecture optimization",
        description: "Re-architect your network delivery frameworks, load balancers, and container execution structures to guarantee stable throughput during sudden traffic spikes.",
      },
    ],
  },
  "cloud-strategy-architecture": {
    categoryHeading: "Build a future ready cloud architecture from day one",
    services: [
      {
        tag: "CLOUD STRATEGY SERVICES",
        title: "Cloud strategy & business case",
        description: "Align your migration goals with concrete corporate KPIs, defining total cost of ownership forecasts and financial impact models to justify infrastructure investments.",
      },
      {
        tag: "CLOUD STRATEGY SERVICES",
        title: "Cloud readiness & gap assessment",
        description: "Evaluate your legacy applications, development team skillsets, and regulatory profiles to discover underlying technical debt before starting cloud migration plans.",
      },
      {
        tag: "CLOUD STRATEGY SERVICES",
        title: "Target architecture & landing zone design",
        description: "Architect secure multi-tenant network perimeters, IAM structures, and baseline virtual networks configured to support production enterprise workflows safely.",
      },
      {
        tag: "CLOUD STRATEGY SERVICES",
        title: "Cloud governance & operating model",
        description: "Establish robust organizational policies, cloud budgeting guardrails, and compliance tracking standards to ensure long-term runtime environment control.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 10.43.52 AM.jpg
  "infrastructure-modernization": {
    categoryHeading: "Infrastructure modernization services include",
    services: [
      {
        tag: "INFRASTRUCTURE MODERNIZATION",
        title: "Infrastructure assessment & planning",
        description: "Profile your active computing environments to catalog asset dependencies, identify performance bottlenecks, and design a balanced, risk-mitigated migration pathway.",
      },
      {
        tag: "INFRASTRUCTURE MODERNIZATION",
        title: "Cloud migration & architecture design",
        description: "Re-platform or refactor your mission-critical applications over to scalable cloud infrastructure without triggering operational downtime or regression issues.",
      },
      {
        tag: "INFRASTRUCTURE MODERNIZATION",
        title: "Infrastructure optimization & cost management",
        description: "Analyze and tune active virtual network nodes, balance compute clusters, and reconfigure datastores to systematically eliminate continuous operational overspend.",
      },
      {
        tag: "INFRASTRUCTURE MODERNIZATION",
        title: "Security, compliance & governance",
        description: "Embed strict zero-trust security perimeters, automated threat auditing frameworks, and localized industry data compliance controls across all infrastructure channels.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 10.44.16 AM.jpg
  "cloudops-devops": {
    categoryHeading: "tkxel’s CloudOps & DevOps capabilities: automation, CI/CD, observability, operations",
    services: [
      {
        tag: "CLOUDOPS & DEVOPS",
        title: "DevOps engineering & CI/CD pipelines",
        description: "Automate build, test, and release with blue/green, canary, and rolling deployments. Ensure pipeline reliability, test automation, and gating aligned with Well-Architected operational excellence.",
      },
      {
        tag: "CLOUDOPS & DEVOPS",
        title: "Infrastructure-as-code (IaC) automation",
        description: "Codify your computing components using modern declarative scripting tools to ensure repeatable, drift-free environments across staging and live production systems.",
      },
      {
        tag: "CLOUDOPS & DEVOPS",
        title: "CloudOps & platform operations",
        description: "Establish round-the-clock infrastructure monitoring networks, proactive system alerting, and auto-scaling logic arrays to guarantee system availability SLAs.",
      },
      {
        tag: "CLOUDOPS & DEVOPS",
        title: "Kubernetes & container deployment",
        description: "Orchestrate complex container groups with microservices, ensuring smooth load balancing, rapid fault recovery, and optimal machine utilization profiles.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 10.44.47 AM.png
  "cloud-cost-optimization": {
    categoryHeading: "What we offer",
    services: [
      {
        tag: "ANALYZE SPEND",
        title: "Cost assessment & benchmarking",
        description: "Deep dive into your raw cross-cloud utilization logs to illuminate cost attributions, identify hidden platform fees, and set up clear cost operational baselines.",
      },
      {
        tag: "RIGHTSIZE",
        title: "Rightsizing & resource optimization",
        description: "Automatically match server computing capacities with real-time operational loads, systematically turning off zombie nodes and shrinking over-provisioned components.",
      },
      {
        tag: "MAXIMIZE SAVINGS",
        title: "Pricing model & discount optimization",
        description: "Leverage long-term reserved instances, specific platform commitment plans, and spot instances to lower core cloud subscription rates.",
      },
      {
        tag: "EVOLVE SYSTEMS",
        title: "Architecture modernization & FinOps",
        description: "Refactor backend architectures into highly scalable serverless setups, establishing ongoing monitoring loops to align computing overhead with actual user growth.",
      },
    ],
  },
  "cloud-migration": {
    categoryHeading: "Cloud migration services built for scale",
    services: [
      {
        tag: "MIGRATION SERVICE",
        title: "Cloud readiness and migration assessment",
        description: "Analyze software complexity, system dependencies, and organizational readiness to create a comprehensive, low-risk migration playbook tailored to your operational constraints.",
      },
      {
        tag: "MIGRATION SERVICE",
        title: "Migration strategy and target architecture design",
        description: "Define your cloud landing zone, security guardrails, identity structure, network architecture, and modernization blueprint aligned with CAF and the Well-Architected framework.",
      },
      {
        tag: "MIGRATION SERVICE",
        title: "Application migration and modernization",
        description: "Seamlessly transition enterprise applications over to multi-cloud or hybrid clusters, leveraging dynamic refactoring and containerization to unlock maximum system efficiency.",
      },
      {
        tag: "MIGRATION SERVICE",
        title: "Infrastructure migration & workload management",
        description: "Lift, shift, and re-platform heavy corporate data center payloads into highly optimized cloud server blocks without inducing data loss or operational business delays.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 10.58.23 AM.jpg
  "cloud-engineering": {
    categoryHeading: "tkxel’s cloud engineering capabilities: architecture, automation, CI/CD, SRE",
    services: [
      {
        tag: "CLOUD ENGINEERING",
        title: "Cloud architecture & design",
        description: "Architect high-performance, fault-tolerant network topologies across secure environments that effortlessly balance enterprise compute loads and reduce single-points-of-failure.",
      },
      {
        tag: "CLOUD ENGINEERING",
        title: "Infrastructure as code (IaC)",
        description: "Deploy declarative scripts using industry-standard automation frameworks to establish uniform, highly predictable development, staging, and live production environments.",
      },
      {
        tag: "CLOUD ENGINEERING",
        title: "CI/CD & cloud automation",
        description: "Incorporate robust deployment verification pipelines to streamline feature releases, reduce build errors, and accelerate iterative cycle feedback safely.",
      },
      {
        tag: "CLOUD ENGINEERING",
        title: "Kubernetes & container platforms",
        description: "Deploy and orchestrate high-density microservices across flexible, auto-scaling container configurations, reducing runtime configuration issues and overhead costs.",
      },
    ],
  },

  "support-managed-cloud-services": {
    categoryHeading: "tkxel’s managed cloud capabilities",
    services: [
      {
        tag: "SUPPORT MANAGED CLOUD SERVICES",
        title: "24/7 support & cloud operations",
        description: "Ensure continuous service availability with dedicated round-the-clock technical monitoring and response teams trained to handle anomalies before they disrupt your business operations.",
      },
      {
        tag: "SUPPORT MANAGED CLOUD SERVICES",
        title: "Monitoring & observability",
        description: "Gain deep operational clarity through real-time distributed tracing, log aggregation networks, and detailed visualization dashboards to verify cloud system health.",
      },
      {
        tag: "SUPPORT MANAGED CLOUD SERVICES",
        title: "Security & compliance management",
        description: "Enforce persistent network perimeter audits, patch rotations, and automated regulatory scanning to consistently secure sensitive data repositories from outside vectors.",
      },
      {
        tag: "SUPPORT MANAGED CLOUD SERVICES",
        title: "Patch management & ongoing maintenance",
        description: "Systematically test and execute software patches, package upgrades, and infrastructure adjustments during off-peak windows to maintain peak ecosystem security posture.",
      },
    ],
  },

  // Data derived from Screenshot 2026-06-04 at 11.03.23 AM.png
  "multi-cloud-security-compliance": {
    categoryHeading: "Multi-cloud security & compliance services built for modern cloud environments",
    services: [
      {
        tag: "MULTI CLOUD SERVICES",
        title: "Multi-cloud security architecture",
        description: "Design centralized zero-trust policies and ironclad defensive blueprints that cleanly secure operational data and app services across heterogeneous vendor networks.",
      },
      {
        tag: "MULTI CLOUD SERVICES",
        title: "Cloud security posture management (CSPM)",
        description: "Incorporate continuous configuration auditing tools to identify misconfigured assets, combat architectural compliance drift, and isolate vulnerability risks in real time.",
      },
      {
        tag: "MULTI CLOUD SERVICES",
        title: "Cloud workload protection (CWPP)",
        description: "Defend continuous runtime resources, serverless computing functions, and dynamic container groups against specialized malware injections and external attacks.",
      },
      {
        tag: "MULTI CLOUD SERVICES",
        title: "Identity & access governance",
        description: "Enforce granular access controls, strict multi-factor verification sequences, and least-privilege policies across all multi-cloud enterprise resources.",
      },
    ],
  },
};

export const getServicesByCategory = (categorySlug: string): SubServiceCard[] => {
  return serviceCategoryMap[categorySlug]?.services || [];
};